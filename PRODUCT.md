# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

Static HTML/CSS implementation (incumbent `index.html`).

## Users

Pengunjung homelab pribadi dan kontributor VexCoreAI yang mengecek proyek VexLab lewat satu halaman poster publik.

## Product Purpose

Mengidentifikasi VexLab sebagai proyek homelab VexCoreAI, menyajikan komponennya (SSH, PVE, Docker, Hermes), dan mengarahkan pengunjung ke repositori khusus di github.com/VexCoreAI/vexlab.

## Positioning

Belum ditetapkan. Nada poster terkompresi untuk proyek homelab adalah arah yang dinyatakan di DESIGN.md, namun belum ada klaim diferensiasi pasar yang dapat dibenarkan secara benar. [Belum diatur.]

## Operating Context

Pengunjung membuka halaman sekali untuk mengetahui apa itu VexLab lalu klik melalui ke github.com/VexCoreAI/vexlab. Tidak ada akun, workspace, atau alur terautentikasi.

## Capabilities and Constraints

- Mengidentifikasi VexLab sebagai proyek homelab VexCoreAI.
- Mencantumkan hanya komponen yang disediakan: SSH, PVE, Docker, Hermes.
- Terhubung ke repositorinya (https://github.com/VexCoreAI/vexlab).
- Tema light tetap; halaman landing publik, bukan aplikasi dengan workspace yang dapat dipilih pengguna.
- Tidak ada font remote; system sans untuk salinan pendukung, Impact untuk nama.
- Motion terbatas pada umpan balik hover/active; prefers-reduced-motion dihormati.

## Brand Commitments

- Nama: VexCoreAI (produk), VexLab (proyek).
- Palet: warm paper #f3efe3, ink #171915, dark red #a5331d untuk status dan focus/hover.
- Type: Impact untuk VexLab; system sans untuk yang lain.

## Evidence on Hand

- DESIGN.md: brief visual incumbent.
- index.html: implementasi HTML/CSS statis yang dapat dijalankan.
- https://github.com/VexCoreAI/vexlab: repositori yang ditautkan.

Tidak ada testimoni, benchmarks, harga, atau studi kasus yang ada; pekerjaan mendatang tidak boleh membuatnya bohong.

## Product Principles

- Identitas publik dulu: halaman adalah poster landing, bukan workspace aplikasi terautentikasi.
- Scanabilitas: detail proyek tetap mudah di-scan di dalam layout asimetris.
- Gerak merespons pengunjung; tidak pernah bersaing dengan pesan.
- Tidak ada dependensi remote: font sistem saja.
