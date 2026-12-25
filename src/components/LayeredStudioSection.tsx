import React, { useEffect, useMemo, useState } from 'react';
import DOMPurify from 'dompurify';
import {
  ArrowDown,
  ArrowUp,
  Download,
  Eye,
  EyeOff,
  Layers,
  Palette,
  Save,
  Sparkles,
  Trash2,
  Type,
} from 'lucide-react';
import type { SavedPoster } from '../types';

interface LayeredStudioSectionProps {
  savedPosters: SavedPoster[];
  onSavePoster: (title: string, theme: string, svgContent: string) => Promise<void>;
  onDeletePoster: (posterId: string) => Promise<void>;
}

interface ParsedLayer {
  index: number;
  id: string;
  label: string;
  visible: boolean;
  fillColor: string;
}

interface ParsedTextNode {
  index: number;
  text: string;
}

const STARTER_TEMPLATE_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="600" height="600">
  <g id="layer-latar" data-layer-name="Latar Pastel">
    <rect x="0" y="0" width="600" height="600" rx="36" fill="#E0F2FE" />
    <circle cx="510" cy="95" r="55" fill="#FEF08A" />
    <circle cx="95" cy="510" r="70" fill="#BAE6FD" />
  </g>
  <g id="layer-bingkai" data-layer-name="Bingkai Kartu">
    <rect x="32" y="32" width="536" height="536" rx="28" fill="#FFFFFF" stroke="#7DD3FC" stroke-width="6" />
    <rect x="52" y="52" width="496" height="96" rx="20" fill="#FEF9C3" />
  </g>
  <g id="layer-ilustrasi" data-layer-name="Bintang & Awan Ceria">
    <circle cx="300" cy="285" r="78" fill="#FEF08A" stroke="#F59E0B" stroke-width="5" />
    <path d="M300 225 L318 265 L362 270 L328 298 L338 342 L300 320 L262 342 L272 298 L238 270 L282 265 Z" fill="#F59E0B" />
    <ellipse cx="170" cy="245" rx="46" ry="26" fill="#E0F2FE" />
    <ellipse cx="430" cy="245" rx="46" ry="26" fill="#E0F2FE" />
  </g>
  <g id="layer-teks" data-layer-name="Teks Judul & Doa">
    <text x="300" y="112" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="30" font-weight="700" fill="#0C4A6E">KARTU ANAK HEBAT</text>
    <text x="300" y="420" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="24" font-weight="700" fill="#172A3A">Bismillahirrahmanirrahim</text>
    <text x="300" y="462" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="18" fill="#475569">Awali setiap kebaikan dengan menyebut nama Allah</text>
    <text x="300" y="522" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="14" font-weight="600" fill="#0284C7">Kurikulum MomDadPintar</text>
  </g>
</svg>`;

const STUDIO_PRESETS = [
  {
    label: 'Poster Doa Makan',
    title: 'Doa Sebelum Makan',
    prompt: 'Kartu belajar doa sebelum makan dengan ilustrasi piring buah sehat, sendok lucu, bintang pastel, dan tipografi anak ceria.',
  },
  {
    label: 'Sertifikat Anak Hebat',
    title: 'Sertifikat Bintang Harian',
    prompt: 'Sertifikat penghargaan anak hebat minggu ini dengan piala kuning lembut, pita biru langit, dan bintang berkilau.',
  },
  {
    label: 'Kartu Buah Bergizi',
    title: 'Ayo Makan Buah Segar',
    prompt: 'Flashcard edukasi gizi anak menampilkan apel, pisang, dan alpukat tersenyum dengan latar biru pastel.',
  },
];

export const LayeredStudioSection: React.FC<LayeredStudioSectionProps> = ({
  savedPosters,
  onSavePoster,
  onDeletePoster,
}) => {
  const [title, setTitle] = useState('Kartu Anak Hebat');
  const [prompt, setPrompt] = useState(STUDIO_PRESETS[0].prompt);
  const [aspectRatio, setAspectRatio] = useState<'1:1' | '4:3' | '3:4'>('1:1');
  const [rawSvg, setRawSvg] = useState<string>(STARTER_TEMPLATE_SVG);
  const [generating, setGenerating] = useState(false);
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [statusMsg, setStatusMsg] = useState('');

  const [layers, setLayers] = useState<ParsedLayer[]>([]);
  const [textNodes, setTextNodes] = useState<ParsedTextNode[]>([]);

  const sanitizedSvg = useMemo(
    () => DOMPurify.sanitize(rawSvg, { USE_PROFILES: { svg: true } }),
    [rawSvg]
  );

  useEffect(() => {
    const parser = new DOMParser();
    const doc = parser.parseFromString(sanitizedSvg, 'image/svg+xml');
    const svgEl = doc.querySelector('svg');
    if (!svgEl) return;

    const directGroups = Array.from(svgEl.children).filter(
      (el) => el.tagName.toLowerCase() === 'g'
    );
    const parsedLayers: ParsedLayer[] = directGroups.map((g, idx) => {
      const displayAttr = g.getAttribute('display');
      const firstShape = g.querySelector('rect, circle, ellipse, path, polygon');
      const fill = firstShape?.getAttribute('fill') || '#0284C7';
      return {
        index: idx,
        id: g.getAttribute('id') || `layer-${idx + 1}`,
        label: g.getAttribute('data-layer-name') || g.getAttribute('id') || `Lapisan ${idx + 1}`,
        visible: displayAttr !== 'none',
        fillColor: /^#[0-9A-Fa-f]{6}$/.test(fill) ? fill : '#E0F2FE',
      };
    });
    setLayers(parsedLayers);

    const texts = Array.from(svgEl.querySelectorAll('text')).map((el, idx) => ({
      index: idx,
      text: el.textContent || '',
    }));
    setTextNodes(texts);
  }, [sanitizedSvg]);

  const mutateSvgDom = (mutator: (svgEl: SVGSVGElement) => void) => {
    const parser = new DOMParser();
    const doc = parser.parseFromString(sanitizedSvg, 'image/svg+xml');
    const svgEl = doc.querySelector('svg');
    if (!svgEl) return;
    mutator(svgEl);
    const serializer = new XMLSerializer();
    const next = DOMPurify.sanitize(serializer.serializeToString(svgEl), {
      USE_PROFILES: { svg: true },
    });
    setRawSvg(next);
  };

  const toggleLayerVisibility = (layerIndex: number) => {
    mutateSvgDom((svgEl) => {
      const groups = Array.from(svgEl.children).filter((el) => el.tagName.toLowerCase() === 'g');
      const target = groups[layerIndex];
      if (!target) return;
      const isHidden = target.getAttribute('display') === 'none';
      if (isHidden) {
        target.removeAttribute('display');
      } else {
        target.setAttribute('display', 'none');
      }
    });
  };

  const moveLayer = (layerIndex: number, dir: -1 | 1) => {
    mutateSvgDom((svgEl) => {
      const groups = Array.from(svgEl.children).filter((el) => el.tagName.toLowerCase() === 'g');
      const targetIdx = layerIndex + dir;
      if (targetIdx < 0 || targetIdx >= groups.length) return;
      const current = groups[layerIndex];
      const sibling = groups[targetIdx];
      if (dir === -1) {
        svgEl.insertBefore(current, sibling);
      } else {
        svgEl.insertBefore(sibling, current);
      }
    });
  };

  const updateLayerColor = (layerIndex: number, hexColor: string) => {
    mutateSvgDom((svgEl) => {
      const groups = Array.from(svgEl.children).filter((el) => el.tagName.toLowerCase() === 'g');
      const target = groups[layerIndex];
      if (!target) return;
      const shape = target.querySelector('rect, circle, ellipse, path, polygon');
      if (shape) {
        shape.setAttribute('fill', hexColor);
      }
    });
  };

  const updateTextNode = (textIndex: number, value: string) => {
    mutateSvgDom((svgEl) => {
      const texts = Array.from(svgEl.querySelectorAll('text'));
      if (texts[textIndex]) {
        texts[textIndex].textContent = value;
      }
    });
  };

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setStatusMsg('');
    setGenerating(true);
    try {
      const res = await fetch('/api/studio/generate-layered-svg', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, prompt, aspectRatio }),
      });
      const data = await res.json();
      if (!res.ok || !data.svg) {
        setErrorMsg(data.error || 'Gagal membuat poster berlapis.');
        return;
      }
      setRawSvg(DOMPurify.sanitize(data.svg, { USE_PROFILES: { svg: true } }));
      setStatusMsg('Poster berlapis berhasil dibuat! Silakan sunting lapisan atau teks di panel kanan.');
    } catch {
      setErrorMsg('Terjadi gangguan jaringan saat membuat poster.');
    } finally {
      setGenerating(false);
    }
  };

  const handleDownloadSvg = () => {
    const blob = new Blob([sanitizedSvg], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${title.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'poster-anak-hebat'}.svg`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const handleSave = async () => {
    setErrorMsg('');
    setStatusMsg('');
    setSaving(true);
    try {
      await onSavePoster(title.trim() || 'Poster Anak Hebat', aspectRatio, sanitizedSvg);
      setStatusMsg('Poster tersimpan ke galeri akun Anda.');
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : 'Gagal menyimpan poster.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Studio Header & Generator Form */}
      <div className="bg-gradient-to-br from-white via-[#F6FBFF] to-[#FEF9C3]/55 border border-[#CFE7FB] rounded-[28px] p-6 sm:p-8 shadow-[0_12px_32px_-16px_rgba(2,132,199,0.18)] space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-[#0284C7] mb-1">
              Studio Kartu &amp; Poster Edukatif Berlapis
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#14283C]">
              Buat &amp; Edit Lapisan Poster Anak
            </h2>
            <p className="text-sm text-[#475569] mt-1">
              Buat poster doa, sertifikat prestasi, atau flashcard anak dengan lapisan vektor yang bisa disembunyikan, diubah warna, dan diedit teksnya.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {STUDIO_PRESETS.map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => {
                  setTitle(preset.title);
                  setPrompt(preset.prompt);
                }}
                className="px-3.5 py-2 rounded-xl bg-[#F0F9FF] hover:bg-[#E0F2FE] border border-[#BAE6FD] text-xs font-bold text-[#0C4A6E] transition-colors cursor-pointer"
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        <form onSubmit={handleGenerate} className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-end">
          <div className="lg:col-span-3">
            <label className="block text-xs font-semibold text-[#475569] mb-1">Judul Poster</label>
            <input
              type="text"
              maxLength={100}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-sm text-[#172A3A] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]"
            />
          </div>
          <div className="lg:col-span-5">
            <label className="block text-xs font-semibold text-[#475569] mb-1">Deskripsi Tema Visual</label>
            <input
              type="text"
              maxLength={400}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-sm text-[#172A3A] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]"
            />
          </div>
          <div className="lg:col-span-2">
            <label className="block text-xs font-semibold text-[#475569] mb-1">Rasio</label>
            <select
              value={aspectRatio}
              onChange={(e) => setAspectRatio(e.target.value as '1:1' | '4:3' | '3:4')}
              className="w-full px-3 py-2.5 rounded-xl border border-[#CBD5E1] text-sm text-[#172A3A] bg-white focus:outline-none focus:ring-2 focus:ring-[#38BDF8]"
            >
              <option value="1:1">1:1 Kartu</option>
              <option value="4:3">4:3 Lanskap</option>
              <option value="3:4">3:4 Poster</option>
            </select>
          </div>
          <div className="lg:col-span-2">
            <button
              type="submit"
              disabled={generating}
              className="w-full py-2.5 px-4 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-60"
            >
              <Sparkles className="w-4 h-4" />
              <span>{generating ? 'Membuat...' : 'Buat Poster'}</span>
            </button>
          </div>
        </form>

        {errorMsg && (
          <p className="text-xs font-medium text-[#DC2626] bg-[#FEF2F2] border border-[#FECACA] rounded-xl px-4 py-2.5">
            {errorMsg}
          </p>
        )}
        {statusMsg && (
          <p className="text-xs font-medium text-[#059669] bg-[#ECFDF5] border border-[#A7F3D0] rounded-xl px-4 py-2.5">
            {statusMsg}
          </p>
        )}
      </div>

      {/* Interactive Preview & Layer Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Live SVG Canvas */}
        <div className="lg:col-span-7 bg-white border border-[#CFE7FB] rounded-[28px] p-6 shadow-[0_12px_32px_-16px_rgba(2,132,199,0.18)] space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-base font-bold text-[#14283C]">Pratinjau Kanvas Vektor</h3>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleDownloadSvg}
                className="px-3.5 py-2 rounded-xl bg-[#FEF9C3] hover:bg-[#FEF08A] border border-[#FDE047] text-[#78350F] text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Unduh .SVG</span>
              </button>
              <button
                type="button"
                onClick={handleSave}
                disabled={saving}
                className="px-3.5 py-2 rounded-xl bg-[#059669] hover:bg-[#047857] text-white text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-60 shadow-xs"
              >
                <Save className="w-3.5 h-3.5" />
                <span>{saving ? 'Menyimpan...' : 'Simpan ke Galeri'}</span>
              </button>
            </div>
          </div>

          <div
            className="w-full rounded-2xl border border-[#D5E9FB] bg-gradient-to-br from-[#F4FAFF] to-[#FFFDF4] p-4 flex items-center justify-center overflow-hidden [&>svg]:max-w-full [&>svg]:max-h-[460px] [&>svg]:h-auto"
            dangerouslySetInnerHTML={{ __html: sanitizedSvg }}
          />
        </div>

        {/* Right: Layer & Text Controls */}
        <div className="lg:col-span-5 space-y-5">
          {/* Layer List */}
          <div className="bg-white border border-[#CFE7FB] rounded-[28px] p-6 shadow-[0_12px_32px_-16px_rgba(2,132,199,0.18)] space-y-3">
            <div className="flex items-center gap-2 text-[#0284C7] mb-1">
              <Layers className="w-5 h-5" />
              <h3 className="text-base font-bold text-[#14283C]">
                Susunan Lapisan ({layers.length})
              </h3>
            </div>
            {layers.length === 0 ? (
              <p className="text-xs text-[#64748B]">
                Lapisan &lt;g&gt; akan muncul di sini setelah SVG dimuat.
              </p>
            ) : (
              <div className="space-y-2">
                {layers.map((layer) => (
                  <div
                    key={`${layer.id}-${layer.index}`}
                    className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-[#F8FBFF] border border-[#E2E8F0]"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <button
                        type="button"
                        onClick={() => toggleLayerVisibility(layer.index)}
                        className="p-1.5 rounded-lg bg-white border border-[#CBD5E1] text-[#334155] hover:text-[#0284C7] cursor-pointer"
                        aria-label="Tampilkan atau sembunyikan lapisan"
                      >
                        {layer.visible ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5 text-[#94A3B8]" />}
                      </button>
                      <span className="text-xs font-bold text-[#172A3A] truncate">{layer.label}</span>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <label className="inline-flex items-center cursor-pointer" title="Ubah warna utama lapisan">
                        <Palette className="w-3.5 h-3.5 text-[#64748B] mr-1" />
                        <input
                          type="color"
                          value={layer.fillColor}
                          onChange={(e) => updateLayerColor(layer.index, e.target.value)}
                          className="w-6 h-6 rounded border-0 bg-transparent cursor-pointer"
                        />
                      </label>
                      <button
                        type="button"
                        disabled={layer.index === 0}
                        onClick={() => moveLayer(layer.index, -1)}
                        className="p-1 rounded-lg bg-white border border-[#E2E8F0] text-[#475569] disabled:opacity-35 cursor-pointer"
                        aria-label="Pindah ke bawah"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={layer.index === layers.length - 1}
                        onClick={() => moveLayer(layer.index, 1)}
                        className="p-1 rounded-lg bg-white border border-[#E2E8F0] text-[#475569] disabled:opacity-35 cursor-pointer"
                        aria-label="Pindah ke atas"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Live Text Editor */}
          <div className="bg-white border border-[#CFE7FB] rounded-[28px] p-6 shadow-[0_12px_32px_-16px_rgba(2,132,199,0.18)] space-y-3">
            <div className="flex items-center gap-2 text-[#D97706] mb-1">
              <Type className="w-5 h-5" />
              <h3 className="text-base font-bold text-[#14283C]">Sunting Teks Poster</h3>
            </div>
            {textNodes.length === 0 ? (
              <p className="text-xs text-[#64748B]">Tidak ada elemen teks terdeteksi pada poster ini.</p>
            ) : (
              <div className="space-y-2.5">
                {textNodes.map((node) => (
                  <div key={node.index}>
                    <label className="block text-[11px] font-semibold text-[#64748B] mb-1">
                      Teks #{node.index + 1}
                    </label>
                    <input
                      type="text"
                      value={node.text}
                      onChange={(e) => updateTextNode(node.index, e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-[#CBD5E1] text-xs font-medium text-[#172A3A] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Saved Posters Gallery */}
      {savedPosters.length > 0 && (
        <div className="bg-white border border-[#CFE7FB] rounded-[28px] p-6 shadow-[0_12px_32px_-16px_rgba(2,132,199,0.18)]">
          <h3 className="text-lg font-bold text-[#14283C] mb-4">Galeri Poster Tersimpan</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {savedPosters.map((poster) => (
              <div
                key={poster.id}
                className="border border-[#E2E8F0] rounded-2xl p-3 bg-[#F8FBFF] flex flex-col justify-between gap-3"
              >
                <div
                  className="h-36 rounded-xl bg-white border border-[#E2E8F0] overflow-hidden flex items-center justify-center p-2 [&>svg]:max-w-full [&>svg]:max-h-full"
                  dangerouslySetInnerHTML={{
                    __html: DOMPurify.sanitize(poster.svgContent, { USE_PROFILES: { svg: true } }),
                  }}
                />
                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setTitle(poster.title);
                      setRawSvg(DOMPurify.sanitize(poster.svgContent, { USE_PROFILES: { svg: true } }));
                    }}
                    className="text-xs font-bold text-[#0284C7] hover:underline truncate text-left cursor-pointer"
                  >
                    {poster.title}
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeletePoster(poster.id)}
                    className="p-1.5 rounded-lg text-[#94A3B8] hover:text-[#DC2626] cursor-pointer"
                    aria-label="Hapus poster"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
