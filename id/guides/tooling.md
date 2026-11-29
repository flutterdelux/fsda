# Tooling

Dokumen ini menjelaskan ekosistem *tooling* resmi untuk Feature Slice Driven Architecture (FSDA).

## Status

**FSDA CLI (`fsda_cli`) sudah tersedia.**

*Tooling* ini dirilis secara resmi sebagai alat *scaffolding* dan otomatisasi alur kerja berbasis CLI (*open-source*) yang dipublikasikan di [pub.dev](https://pub.dev) di bawah lisensi BSD-3-Clause.

## Kemampuan Utama

FSDA CLI menjaga konsistensi arsitektur di seluruh *workspace* dengan mengotomatisasi:

* **Scaffolding Workspace & Layer:** Menghasilkan *workspace* monorepo, aplikasi, modul, dan *feature slice* secara terstandar.
* **Konvensi Penamaan & Struktur:** Menegakkan penamaan `snake_case`, *barrel export*, serta organisasi file di seluruh lapisan *domain*, *data*, dan *presentation*.
* **Generasi Sequence & Logic:** Membuat kerangka *sequence* *end-to-end* dari *data* ke *domain*, logika manajemen *state* (BLoC/Cubit, Riverpod, Provider/GetX), serta template UI.
* **Sinkronisasi Dependensi & Paket:** Mengelola versi paket secara terpusat (`.fsda/config.yaml`) serta menghubungkan *dependency injection* di seluruh modul dan aplikasi.

## Alur Kerja Generasi (Generation Workflows)

FSDA CLI v2.0.0 mendukung tiga alur kerja yang saling melengkapi sesuai preferensi tim Anda:

1. **Mode Imperatif (Imperative Mode)** — Menjalankan perintah terminal secara langsung (`fsda gen`, `fsda compose`, `gen-model`, `gen-sequence`, `gen-logic`, `gen-ui`) untuk *scaffolding* cepat di tempat.
2. **Mode Deklaratif (Declarative Mode)** — Mendefinisikan cetak biru (*blueprint*) *workspace*, modul, fitur, dan UI dalam format rencana YAML terstruktur di bawah `.fsda/plans/`, lalu menerapkannya menggunakan `fsda plan` dan `fsda apply`.
3. **Mode Batch (Batch Mode)** — Menulis dan menyunting rangkaian perintah CLI di dalam `.fsda/run.sh`, lalu mengeksekusinya secara berurutan dalam satu langkah menggunakan `fsda run`.

## Peran Dokumentasi Arsitektur

Meskipun FSDA CLI mengotomatisasi pembuatan *boilerplate*, penyambungan struktur, dan konvensi penamaan, **dokumentasi arsitektur tetap menjadi sumber kebenaran utama (*source of truth*)** untuk:

* merancang logika bisnis dan batasan *domain*
* memilih pola *sequence* yang tepat untuk setiap kasus penggunaan
* meninjau kompromi arsitektur (*trade-offs*) dan komposisi UI kustom

## Sumber Daya

* **Package:** [fsda_cli on pub.dev](https://pub.dev/packages/fsda_cli)
* **CLI Documentation:** [FSDA CLI Docs](https://flutterdelux.github.io/fsda_cli/)
* **Source Repository:** [Github](https://github.com/flutterdelux/fsda_cli)