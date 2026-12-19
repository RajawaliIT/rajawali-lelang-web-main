import { BaseItemDijual, BaseItemLelang } from './data';
import { getDriveImageUrl } from './drive-utils';

// Property Type
export type PropertyType = "Rumah" | "Ruko" | "Villa" | "Apartemen" | "Tanah" | "Gudang" | "Hotel" | "Toko"| "Tanah dan Bangunan"| "Komersial"| "Pabrik";

// Property Interface - extends BaseItemDijual
export interface Property extends BaseItemDijual {
  type: PropertyType;
  landArea: number;
  buildingArea: number;
  certificateType: "SHM" | "HGB" | "SHMASRS" | "SHM & SHGB" ;
  status: "Dijual" | "Featured" | "Sold";
  isHidden?: boolean; // <-- Tambahkan ini
}

// PropertiDilelang Interface - extends BaseItemLelang
export interface PropertiDilelang extends BaseItemLelang {
  type: PropertyType;
  landArea: number;
  buildingArea: number;
  certificateType: "SHM" | "SHGB" | "SHMSRS" | "SHGU" | "SHMSRS"|"SHM & SHGB"| "SHMASRS";
  jamLelang? : string;
  isHidden?: boolean; // <-- Tambahkan ini
}

// Mock Data - Properties (NON-LELANG)
export const properties: Property[] = [
  
{
    id: "RLI_NELP_0001", // <-- CIPUTRA WORLD TOWER
    title: "APARTEMEN MEWAH SIAP HUNI",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Villa",
    location: "Apartemen Ciputra World Lantai 23, Jl. Mayjen Sungkono No.89, Gn. Sari, Kec. Dukuhpakis, Surabaya, Jawa Timur.",
    provinsi: "Jawa Timur",
    kota: "Surabaya",
    landArea: 0,
    buildingArea: 115,
    certificateType: "SHMASRS",
    description:
    `- Kondisi: Bagus
- Jumlah kamar tidur: 2
- Jumlah kamar mandi: 2
- Perabotan lengkap: AC, kitchen set, kompor, kulkas, sofa, wastafel, meja kursi makan`,
    status: "Dijual",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1dE_7tfKtTo6pAsoPVW_bDRvRuGMoj97P"),
      getDriveImageUrl("https://drive.google.com/open?id=1wRAoKKxxlSBN-qedoglf8Z5glynmdanO"),
      getDriveImageUrl("https://drive.google.com/open?id=1D56mojqu7qFmuGyWAJTvlZyXO4QuMmA5"),
      getDriveImageUrl("https://drive.google.com/open?id=1l1YD2cF8pVqpJW_AOgyxiJ_SNbXltxdq"),
      getDriveImageUrl("https://drive.google.com/open?id=12i_PT_buF2xgXSkRBa6gkSiFkE6cSlMs"),
      getDriveImageUrl("https://drive.google.com/open?id=1XV05VRHQs46ouFZ5bWkQ44e82FflEEa9"),
      getDriveImageUrl("https://drive.google.com/open?id=1jv2QhN0RfSRR7_h0JCBWv0DPBK289mDV"),
      getDriveImageUrl("https://drive.google.com/open?id=1EkbYmJYgzOMUk2Z7pBcv2IWQIrA4xLpr")
    ],
    endPrice: 3000000000,
    
  },
{
    id: "RLI_NELP_0002", // <-- Raden Djoko
    title: "DIJUAL SEGERA HUNIAN NYAMAN DUA LANTAI",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Rumah",
    location: "Jl. Dempo Blok DG No.01, Panyunan, Kepuhkiriman, Kec. Waru, Kabupaten Sidoarjo, Jawa Timur.",
    provinsi: "Jawa Timur",
    kota: "Sidoarjo",
    landArea: 162,
    buildingArea: 200,
    certificateType: "SHM",
    description:
    `- 4 menit dari SMAN 1 Waru
- 15 menit dari Sekolah Vision Pondok Tjandra
- 16 menit dari Gerbang Tol Juanda
- 18 menit dari Bandara Internasional Juanda
- 11 menit dari RS Mitra Keluarga Pondok Tjandra`,
    status: "Dijual",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=15aPzBVuTHGjYGAOlN3TcbnbWkuSMhkpc"),
      getDriveImageUrl("https://drive.google.com/open?id=1fX0-6S2cV2JycgCF8yb6318jZC4dGLFm"),
      getDriveImageUrl("https://drive.google.com/open?id=1pCqK8QS1iPypx1VN45ZCXmMLdr13-s9-"),
      getDriveImageUrl("https://drive.google.com/open?id=1nnrf-qHbp_cVIUL4LmwLTR-vJjfMaIhF"),
      getDriveImageUrl("https://drive.google.com/open?id=1QUaLZlxJdhxjmvt5bqxUnNg_8oB_sDnF")
    ],
    endPrice: 2000000000,
    
  },
 
];

// Mock Data - PROPERTI LELANG
export const lelangProperties: PropertiDilelang[] = [
  {
  id: "RLI_ELP_0456", // <-- PT. PINTAGO BARASAKI GROUP
  title: "AGUNAN LELANG RUMAH BERGAYA MODERN",
  isHidden: true,
  type: "Rumah",
  location: "Jl. Pertanian II No. 102 B, Kel. Lebak Bulus, Kec. Cilandak, Kota Jakarta Selatan",
  provinsi: "DKI Jakarta",
  kota: "Jakarta Selatan",
  landArea: 954,
  buildingArea: 467,
  certificateType: "SHM",
  description:
  `- 5 menit dari RS Mayapada Jakarta Selatan
- 6 menit dari Stasiun MRT Lebak Bulus
- 8 menit dari Universitas Muhammadiyah JKT
- 10 menit dari Terminal Pondok Pinang
- 12 menit dari Pondok Indah Mall`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=19FZWSzRaZOjupLU0OXVMO9lkL340xPLn"),
    getDriveImageUrl("https://drive.google.com/open?id=1eD3HkKxssFInxqyRj7VmhGxJk2Gu75Zj"),
    getDriveImageUrl("https://drive.google.com/open?id=1mXK4M-iSdiB785yZLN03tOUjrJOD2uLb"),
  ],
  endPrice: 8000000000,
    tanggalLelang: "2027-01-20",
    batasWaktuLelang: "-",
    jamLelang: "14:20 WIB",
},
{
  id: "RLI_ELP_0455", // <-- PT. WALUKU ENERGI INDONESIA
  title: "SEGERA LELANG HUNIAN DUA LANTAI STRATEGIS",
  isHidden: true,
  type: "Rumah",
  location: "Jl. Kayu VIII No. 09 RT.003 RW.005, Kel. Kayu Putih, Kec. Pulo Gadung, Kota Jakarta Timur",
  provinsi: "DKI Jakarta",
  kota: "Jakarta Timur",
  landArea: 195,
  buildingArea: 299.26,
  certificateType: "SHM",
  description:
  `- 4 menit dari RS EMC Pulomas
- 7 menit dari Arion Mall
- 7 menit dari Gerbang Tol Cempaka Putih
- 7 menit dari Stasiun LRT Pulomas
- 9 menit dari Universitas Negeri Jakarta`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1iXrzVPtx7F07rhhPFmnz2EChA9Z0791M"),
    getDriveImageUrl("https://drive.google.com/open?id=14z5uQ40ZctI8rrDJCAIrOTaxfhTuNz6k"),
    getDriveImageUrl("https://drive.google.com/open?id=1x0rEuOA9SfqaxPwMu_AhmVkXyN_gqzwm"),
  ],
  endPrice: 3227000000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0454", // <-- PT. RUKUN MITRA SEJATI (Kav. 4)
  title: "SEGERA LELANG BANGUNAN GUDANG STRATEGIS",
  isHidden: true,
  type: "Gudang",
  location: "Komplek Pergudangan Pakis Bizpark Kav. 4, Desa Asrikatorn, Kec. Pakis, Kab. Malang, Provinsi Jawa Timur",
  provinsi: "Jawa Timur",
  kota: "Malang",
  landArea: 338,
  buildingArea: 228,
  certificateType: "SHGB",
  description:
  `- 2 menit dari Gerbang Tol Pakis
- 5 menit dari RS Enggal Dangan
- 7 menit dari Pasar Pakis
- 12 menit dari Bandara Abdul Rachman Saleh
- 13 menit dari Araya Golf Club House`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1rycUjDzltRmM5C4uxz7mZ-FIFdItJfDR"),
    getDriveImageUrl("https://drive.google.com/open?id=1wf6dv_hm2-cfn62d3feYySU3qX7MXSdP"),
    getDriveImageUrl("https://drive.google.com/open?id=1-HpI6_6543MsEgPu2ZDo0I0WqZgUFPlo"),
  ],
  endPrice: 3039000000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0453", // <-- PT. RUKUN MITRA SEJATI (Kav. 8)
  title: "SEGERA LELANG GUDANG DUA LANTAI",
  isHidden: true,
  type: "Gudang",
  location: "Komplek Pergudangan Pakis Bizpark Kav. 8, Desa Asrikaton, Kec. Pakis, Kab. Malang, Provinsi Jawa Timur",
  provinsi: "Jawa Timur",
  kota: "Malang",
  landArea: 372,
  buildingArea: 288,
  certificateType: "SHGB",
  description:
  `- 2 menit dari Gerbang Tol Pakis
- 5 menit dari RS Enggal Dangan
- 7 menit dari Pasar Pakis
- 12 menit dari Bandara Abdul Rachman Saleh
- 13 menit dari Araya Golf Club House`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=11E4OjlCZJsY48Qt6FIP7L-kx9CEYjJeD"),
    getDriveImageUrl("https://drive.google.com/open?id=11C3_VbBAcIPzgoQ6M7CJl_-Aq14dp-B3"),
    getDriveImageUrl("https://drive.google.com/open?id=1yhxxuIg7bZBwJDDJ4xuxDZSafljAupJq"),
    getDriveImageUrl("https://drive.google.com/open?id=10U4tRtpOevTxKrgXvkgrfCeR8gyfL4iZ"),
    getDriveImageUrl("https://drive.google.com/open?id=1PjMq0lSeL8U8zp1GPeaqB4kd1HFjzYos"),
  ],
  endPrice: 3001800000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0452", // <-- ADE PRAYOGA, SH
  title: "AGUNAN LELANG RUKO 4 LANTAI",
  isHidden: true,
  type: "Ruko",
  location: "Jl. Kayu VIII No. 09 RT.003 RW.005, Kel. Kayu Putih, Kec. Pulo Gadung, Kota Jakarta Timur",
  provinsi: "DKI Jakarta",
  kota: "Jakarta Timur",
  landArea: 108,
  buildingArea: 230,
  certificateType: "SHGB",
  description:
  `- 7 menit dari Stasiun Pasar Minggu Baru
- 11 menit dari RS Siloam Mampang
- 13 menit dari Stasiun Duren Kalibata
- 14 menit dari Plaza Kalibata
- 16 menit dari Kalibata City`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1A4U3m6N4cTL9b4N1XdtWeTfi8GBdjovn"),
    getDriveImageUrl("https://drive.google.com/open?id=1k-ZTlnT-gwa-6gVlTkdswpH8GsKMf93O"),
    getDriveImageUrl("https://drive.google.com/open?id=1RqdM-3bzdqSgiOMioLtRFhmQdeVGO9sG"),
  ],
  endPrice: 3000000000,
    tanggalLelang: "2027-01-20",
    batasWaktuLelang: "-",
    jamLelang: "13:35 WIB",
},
{
  id: "RLI_ELP_0452", // <-- PT. RUKUN MITRA SEJATI (Kav. 6)
  title: "SEGERA LELANG GUDANG SERBAGUNA",
  isHidden: true,
  type: "Gudang",
  location: "Komplek Pergudangan Pakis Bizpark Kav. 6, Desa Asrikaton, Kec. Pakis, Kab. Malang, Provinsi Jawa Timur",
  provinsi: "Jawa Timur",
  kota: "Malang",
  landArea: 340,
  buildingArea: 288,
  certificateType: "SHGB",
  description:
  `- 2 menit dari Gerbang Tol Pakis
- 5 menit dari RS Enggal Dangan
- 7 menit dari Pasar Pakis
- 12 menit dari Bandara Abdul Rachman Saleh
- 13 menit dari Araya Golf Club House`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1Gyk3zzXpOZkplPKq7xcwdd8aJSRgwcEP"),
    getDriveImageUrl("https://drive.google.com/open?id=1CVJrZ1Cc4w4tDl5UuMf1PnR1cP5V8_GD"),
    getDriveImageUrl("https://drive.google.com/open?id=1AL_fXDd36VBgPDziVU640STt1rtBghEv"),
  ],
  endPrice: 2874400000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0451", // <-- PT. RUKUN MITRA SEJATI (Kav. 3)
  title: "SEGERA LELANG GUDANG PENYIMPANAN",
  isHidden: true,
  type: "Gudang",
  location: "Komplek Pergudangan Pakis Bizpark Kav. 3, Desa Asrikatorn, Kec. Pakis, Kab. Malang, Provinsi Jawa Timur",
  provinsi: "Jawa Timur",
  kota: "Malang",
  landArea: 338,
  buildingArea: 288,
  certificateType: "SHGB",
  description:
  `- 2 menit dari Gerbang Tol Pakis
- 5 menit dari RS Enggal Dangan
- 7 menit dari Pasar Pakis
- 12 menit dari Bandara Abdul Rachman Saleh
- 13 menit dari Araya Golf Club House`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1t8PlN4e4ga89jP7BW38Pz40CJMAnVn9H"),
    getDriveImageUrl("https://drive.google.com/open?id=1GwkGzVIJWuleA96_Ew0XV9Zwpm9wgFUn"),
    getDriveImageUrl("https://drive.google.com/open?id=1HxKaE89B947y4WgMRAU0sbEbxw2FJr8G"),
    getDriveImageUrl("https://drive.google.com/open?id=1Ga0pQYIr5fn9mmeGhNUtSRjMsfa1zNz5"),
  ],
  endPrice: 2865400000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0450", // <-- PT. RUKUN MITRA SEJATI (Kav. 5)
  title: "SEGERA LELANG GUDANG STRATEGIS",
  isHidden: true,
  type: "Gudang",
  location: "Komplek Pergudangan Pakis Bizpark Kav. 5, Desa Asrikaton, Kec. Pakis, Kab. Malang, Provinsi Jawa Timur",
  provinsi: "Jawa Timur",
  kota: "Malang",
  landArea: 340,
  buildingArea: 288,
  certificateType: "SHGB",
  description:
  `- 2 menit dari Gerbang Tol Pakis
- 5 menit dari RS Enggal Dangan
- 7 menit dari Pasar Pakis
- 12 menit dari Bandara Abdul Rachman Saleh
- 13 menit dari Araya Golf Club House`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1iNMyi8hXmx62eryl8BuVcALRj-ampgFF"),
    getDriveImageUrl("https://drive.google.com/open?id=1eEBJ3JMGWQ0DhGeoIJ5lQ0oQM5IgiZ2Y"),
    getDriveImageUrl("https://drive.google.com/open?id=11SO0__z5Upp4YCTBZUwwzIxfaF575eii"),
  ],
  endPrice: 2843800000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0449", // <-- PT. RUKUN MITRA SEJATI (Kav. 7)
  title: "SEGERA LELANG GUDANG KOMERSIAL",
  isHidden: true,
  type: "Gudang",
  location: "Komplek Pergudangan Pakis Bizpark Kav. 7, Desa Asrikaton, Kec. Pakis, Kab. Malang, Provinsi Jawa Timur",
  provinsi: "Jawa Timur",
  kota: "Malang",
  landArea: 340,
  buildingArea: 288,
  certificateType: "SHGB",
  description:
  `- 2 menit dari Gerbang Tol Pakis
- 5 menit dari RS Enggal Dangan
- 7 menit dari Pasar Pakis
- 12 menit dari Bandara Abdul Rachman Saleh
- 13 menit dari Araya Golf Club House`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=10xuSelcAwGf1MK_J3AYS3SiCZvtlsbbl"),
    getDriveImageUrl("https://drive.google.com/open?id=1NwjUErWEcp3SpP4MFLQHjli_yfM4sG0V"),
    getDriveImageUrl("https://drive.google.com/open?id=1N0ZnjjpOcfQpL7Q5UticfBBjnejvuYBJ"),
  ],
  endPrice: 2809880000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0448", // <-- KAHARUDIN
  title: "AGUNAN LELANG TANAH HAMPARAN LUAS",
  isHidden: true,
  type: "Tanah",
  location: "Jl. Raya Sambogunung-Dukun, Desa Sambogunung, Kec. Dukun, Kab. Gresik, Provinsi Jawa Timur",
  provinsi: "Jawa Timur",
  kota: "Gresik",
  landArea: 3738,
  buildingArea: 0,
  certificateType: "SHM",
  description:
  `- 7 menit dari Pasar Dukun
- 7 menit dari Universitas Sunan Gresik
- 14 menit dari Alun-alun Sidayu
- 15 menit dari Wisata Alam Gosari
- 22 menit dari Pantai Delegan`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1_IjzOaIm6t9JrSXPubjAYLFZxKKNXO03"),
    getDriveImageUrl("https://drive.google.com/open?id=1r1rCqOCx6IVRFC5MK5JLmdaV73JT-XKL"),
    getDriveImageUrl("https://drive.google.com/open?id=1sy7pT8plOHxMClcK7a85ZXy77XtOWBpt"),
    getDriveImageUrl("https://drive.google.com/open?id=16yNWvcwv3Jthh-N2q0HdeeAaMBwsU9k7"),
    getDriveImageUrl("https://drive.google.com/open?id=13W_0cGz2nNAqMYFqYymPdD_DvAFouTgO"),
    getDriveImageUrl("https://drive.google.com/open?id=15Qh4zsohfCZEOH_UzDqjQLJ5BE4Q54ps"),
    getDriveImageUrl("https://drive.google.com/open?id=1NfIbsAAcRgahpARRui9f07-S3Sr8zAfV"),
    getDriveImageUrl("https://drive.google.com/open?id=1eDXAHftvQqOpuggwxK30nzFfp7bz_9if"),
  ],
  endPrice: 2364000000,
    tanggalLelang: "2027-01-14",
    batasWaktuLelang: "-",
    jamLelang: "13:00 WIB",
},
{
  id: "RLI_ELP_0447", // <-- DODY WIDODO (Kontrakan 6 Pintu & 2 Kios)
  title: "SEGERA LELANG KONTRAKAN 6 PINTU & 2 KIOS",
  isHidden: true,
  type: "Rumah",
  location: "Jl. Swasembada Barat XVII No. 46 RT. 004 RW. 003, Kel. Kebon Bawang, Kec. Tanjung Priok, Kota Jakarta Utara, Provinsi DKI Jakarta",
  provinsi: "DKI Jakarta",
  kota: "Jakarta Utara",
  landArea: 223,
  buildingArea: 272,
  certificateType: "SHM",
  description:
  `- 4 menit dari RSUD Tanjung Priok
- 6 menit dari Gerbang Tol Kebon Bawang
- 11 menit dari Mall Artha Gading
- 12 menit dari Pasar Ular
- 17 menit dari Global Jaya School`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1M6cpd_J7kCLovxdh2JybHooT9d4LQ8PL"),
    getDriveImageUrl("https://drive.google.com/open?id=1wHGP1QqycBYN0Q8vYHHkvFWjpUnd7WEW"),
    getDriveImageUrl("https://drive.google.com/open?id=1vLQzP42q8sq0om1y9OcOSkSvLS3sczY0"),
    getDriveImageUrl("https://drive.google.com/open?id=1wHJOk0yYSIDXJo5LJgZPzNKWZP4gqo_8"),
    getDriveImageUrl("https://drive.google.com/open?id=1iCm2BWrbeAoAyFZXCuI_oHoDke3klLGA"),
    getDriveImageUrl("https://drive.google.com/open?id=112WbJbA-tjGFXVlLD1SbjzeLVvXeAuGg"),
    getDriveImageUrl("https://drive.google.com/open?id=1-1oDoZRlzjXliyrNCXbr-mVACjwfYuCf"),
    getDriveImageUrl("https://drive.google.com/open?id=1gd0SplWR_gG0f-SO-ibwTZoXUXSHteiV"),
    getDriveImageUrl("https://drive.google.com/open?id=1Qb-jpiRR-MwgullZpGi0mdD_A1975VKw"),
  ],
  endPrice: 1478500000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0446", // <-- DODY WIDODO (Tanah Kosong)
  title: "SEGERA LELANG TANAH KOSONG",
  isHidden: true,
  type: "Tanah",
  location: "Jl. Bumi Daya X, No. 2, RT/RW. 001/02, Kel. Cinere, Kec. Cinere, Kota Depok, Provinsi Jawa Barat",
  provinsi: "Jawa Barat",
  kota: "Depok",
  landArea: 483,
  buildingArea: 0,
  certificateType: "SHM",
  description:
  `- 4 menit dari Pasar Segar Cinere
- 4 menit dari Living Plaza Cinere
- 5 menit dari Gerbang Tol Brigif, Tol Depok-Antasari
- 7 menit dari Rumah Sakit Puri Cinere
- 8 menit dari SMAN 97 Jakarta`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1fEIkGWM-nimzial3g4u8VZlSnxU0Yvho"),
    getDriveImageUrl("https://drive.google.com/open?id=1mXK9vF-c1T_kWZ0qEef6SZH7ZM0wkO65"),
    getDriveImageUrl("https://drive.google.com/open?id=1RWaMBHOpmRhCIAS_xHEYARVz_4e7Hcro"),
  ],
  endPrice: 1200000000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0445", // <-- PT. RUKUN MITRA SEJATI (Hunian Strategis)
  title: "SEGERA LELANG HUNIAN STRATEGIS",
  isHidden: true,
  type: "Rumah",
  location: "Jl. Brigjen Katamso, Kel. Gedog, Kec. Sananwetan, Kota Blitar, Provinsi Jawa Timur",
  provinsi: "Jawa Timur",
  kota: "Blitar",
  landArea: 162,
  buildingArea: 280,
  certificateType: "SHM",
  description:
  `- 2 menit dari Blitar Park
- 5 menit dari Hotel Santika Blitar
- 6 menit dari RSUD Mardi Waluyo Kota Blitar
- 8 menit dari Alun-alun Kota Blitar
- 10 menit dari Stasiun Blitar`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1iVxR_4w7orz4LlHA3DETUeUH61nn3RyG"),
    getDriveImageUrl("https://drive.google.com/open?id=1pl9K7W7dQsJctTZp9hB1RaJYFHDrFcXf"),
    getDriveImageUrl("https://drive.google.com/open?id=1HfuGAM_4vv2nTUm7Pu4ltDpTMoX-0qDP"),
    getDriveImageUrl("https://drive.google.com/open?id=1eOLXhPqRG6RsZyaISleqjkj1JocZIBVF"),
    getDriveImageUrl("https://drive.google.com/open?id=124XBCFcpRlLvCE6M4r1KfRIi20YHafme"),
    getDriveImageUrl("https://drive.google.com/open?id=1iWSfayxADe6yR2sekTVpjugOgNzW_d4-"),
  ],
  endPrice: 1072980000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0444", // <-- RICKY PANDEPOTAN PANJAITAN
  title: "SEGERA LELANG RUMAH DUA LANTAI STRATEGIS",
  isHidden: true,
  type: "Rumah",
  location: "Jl. Bintara IV No. 61 RT 006 RW 001, Kel. Bintara, Kec. Bekasi Barat, Kota Bekasi, Prov. Jawa Barat",
  provinsi: "Jawa Barat",
  kota: "Bekasi",
  landArea: 146,
  buildingArea: 120,
  certificateType: "SHM",
  description:
  `- 6 menit dari RS Islam Jakarta
- 10 menit dari Terminal Pulo Gebang
- 12 menit dari Stasiun Cakung
- 12 menit dari Plaza Buaran
- 12 menit dari Universitas Gunadarma (Kampus J5)`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1vgKksHi5jPnftNwE_uY7LPWvV5bQ722d"),
    getDriveImageUrl("https://drive.google.com/open?id=1f_t7WrkGjxc8sPSRIjZGWJU0bTjsPSOW"),
    getDriveImageUrl("https://drive.google.com/open?id=19BLgQjXNON4JUc1mNVrlA6ha-nEg4iWm"),
  ],
  endPrice: 997000000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0443", // <-- PT. JATI PEMENANG SAMPURNO
  title: "AGUNAN LELANG HUNIAN ASRI",
  isHidden: true,
  type: "Rumah",
  location: "Komplek Permata Pamulang Blok G-25 No. 1, Kel. Bakti Jaya, Kec. Setu, Kota Tangerang Selatan",
  provinsi: "Banten",
  kota: "Tangerang Selatan",
  landArea: 270,
  buildingArea: 57,
  certificateType: "SHM",
  description:
  `- 8 menit dari Paradise Walk Serpong
- 8 menit dari RS Permata Pamulang
- 10 menit dari Universitas Pamulang
- 11 menit dari SD Islam Al Azhar 15 Pamulang
- 19 menit dari Gerbang Tol Pamulang`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1YeDeZRnIeQ5bM-v6PiiJTwG8MuvoaVWD"),
    getDriveImageUrl("https://drive.google.com/open?id=1tK9F_-FfUVLBlDRookIXWXlm9lIAJBSI"),
    getDriveImageUrl("https://drive.google.com/open?id=165GZkf3Wb37h4dUDuniIVbN7uKl85giF"),
  ],
  endPrice: 950000000,
    tanggalLelang: "2027-01-12",
    batasWaktuLelang: "-",
    jamLelang: "11:15 WIB",
},
{
  id: "RLI_ELP_0442", // <-- PT. RUKUN MITRA SEJATI (Rumah & Tempat Usaha)
  title: "SEGERA LELANG RUMAH & TEMPAT USAHA STRATEGIS",
  isHidden: true,
  type: "Rumah",
  location: "Jl. Kenari, Kel. Plosokerep, Kec. Sananwetan, Kota Blitar, Provinsi Jawa Timur",
  provinsi: "Jawa Timur",
  kota: "Blitar",
  landArea: 186,
  buildingArea: 250,
  certificateType: "SHM",
  description:
  `- 1 menit dari Terminal Tipe A Patria Kota Blitar
- 8 menit dari Stasiun Blitar
- 8 menit dari Alun-alun Kota Blitar
- 8 menit dari RSUD Mardi Waluyo Kota Blitar
- 8 menit dari Pasar Kademangan`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1qsyI_czLrBeiZxNCfzQdeNM8QrZP3Duj"),
    getDriveImageUrl("https://drive.google.com/open?id=1geo5pmxOv2SrHujvupNXbkoIge7L0x7q"),
  ],
  endPrice: 836400000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0441", // <-- RISKY ANANDHITIO
  title: "AGUNAN LELANG RUMAH CLUSTER DI PUSAT KOTA",
  isHidden: true,
  type: "Rumah",
  location: "Cluster Amala Villasa Blok B No. 03, Kel. Sawah, Kec. Ciputat, Kota Tangerang Selatan",
  provinsi: "Banten",
  kota: "Tangerang Selatan",
  landArea: 65,
  buildingArea: 72,
  certificateType: "SHM",
  description:
  `- 5 menit dari Stasiun Jurangmangu
- 8 menit dari Gerbang Tol Pondok Aren 1
- 10 menit dari Bintaro Jaya Xchange
- 10 menit dari RS Premier Bintaro
- 17 menit dari Global Jaya School`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1IByMlORrFwtLktYSldmPjRn9VLC94kS4"),
    getDriveImageUrl("https://drive.google.com/open?id=1XnOT7UwsqaR_8f0hHBW-j4vAcpRNZNwj"),
    getDriveImageUrl("https://drive.google.com/open?id=1BRoqc-94yNPXch7CzkFI--CSB-iOE37O"),
  ],
  endPrice: 805310000,
  tanggalLelang: "2027-01-20",
  batasWaktuLelang: "-",
  jamLelang: "11:00 WIB",
},
{
  id: "RLI_ELP_0440", // <-- RINALDY ARIFIN SIREGAR
  title: "SEGERA LELANG RUMAH TINGGAL STRATEGIS",
  isHidden: true,
  type: "Rumah",
  location: "Perum Bumi Serpong Residence Blok D No. 51 Type Clarita, Kel. Pondok Benda, Kec. Pamulang, Kota Tangerang Selatan",
  provinsi: "Banten",
  kota: "Tangerang Selatan",
  landArea: 96,
  buildingArea: 31,
  certificateType: "SHM",
  description:
  `- 5 menit dari Pamulang Square
- 7 menit dari SMAN 3 Kota Tangsel
- 8 menit dari Universitas Pamulang 2
- 10 menit dari RS Hermina Serpong
- 21 menit dari Gerbang Tol Pamulang`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=11rvMvZp2YwkPzFYGo57pufNEjNJ0Z6rX"),
    getDriveImageUrl("https://drive.google.com/open?id=1YFjj2AkGR_QSvoH-Y757V4d3XH9A-Ojg"),
    getDriveImageUrl("https://drive.google.com/open?id=11eVxJmnOYyD91KeC3iGz68g6EMEcGmTi"),
  ],
  endPrice: 528500000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0439", // <-- ISMI JAYANTI
  title: "SEGERA LELANG RUMAH TINGGAL",
  isHidden: true,
  type: "Rumah",
  location: "Jl. Ikan Dorang R-IV/02 RT.019 RW.004, Kel. Blurukidul, Kec. Sidoarjo, Kab. Sidoarjo",
  provinsi: "Jawa Timur",
  kota: "Sidoarjo",
  landArea: 96,
  buildingArea: 96,
  certificateType: "SHGB",
  description:
  `- 6 menit dari Fave Hotel Sidoarjo
- 8 menit dari Alun-alun Kab. Sidoarjo
- 12 menit dari Lippo Plaza Sidoarjo
- 12 menit dari RS Delta Surya
- 31 menit dari Gerbang Tol Sidoarjo`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1VAEbfqUbYHBFautmkFBJTvTiCJJ3p67Z"),
    getDriveImageUrl("https://drive.google.com/open?id=1VbugjJs9ROC5Z5SMYpsFjVVR7uBLHG7p"),
    getDriveImageUrl("https://drive.google.com/open?id=1CR-mzKdCf2WSHbqo2vc9KM1VpGst8R2J"),
    getDriveImageUrl("https://drive.google.com/open?id=1kG7od0nCxTdhrA9P7NZyyFEyqymKrUsV"),
    getDriveImageUrl("https://drive.google.com/open?id=1PQp_PeQAmsRgnExRaHhEJolpyxj5RCJq"),
  ],
  endPrice: 458000000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0438", // <-- SUJADI
  title: "SEGERA LELANG BANGUNAN RUMAH TINGGAL",
  isHidden: true,
  type: "Rumah",
  location: "Bluru Permai Blok FP.18, Kel. Bluru Kidul, Kec. Sidoarjo, Kab. Sidoarjo",
  provinsi: "Jawa Timur",
  kota: "Sidoarjo",
  landArea: 72,
  buildingArea: 139,
  certificateType: "SHGB",
  description:
  `- 9 menit dari Fave Hotel Sidoarjo
- 9 menit dari Alun-alun Kab. Sidoarjo
- 13 menit dari Stasiun Sidoarjo
- 14 menit dari RS Delta Surya
- 14 menit dari Lippo Plaza Sidoarjo`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1KEU-ffuoBkmAINVa8Zdv3H8DJtcsqQU7"),
    getDriveImageUrl("https://drive.google.com/open?id=1nNfCkhoR2H2zCHZe_I4xUE3_pJiXTtzg"),
    getDriveImageUrl("https://drive.google.com/open?id=15JElg_nVnWcBP5xjJnDAHYqRqpKvRrVu"),
  ],
  endPrice: 434000000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0437", // <-- SYAMSUDIN
  title: "AGUNAN LELANG RUMAH MURAH DUA LANTAI",
  isHidden: true,
  type: "Rumah",
  location: "Perum Pepabri Bumi Pratama, Jalan Arjuna Blok P No. 2, Desa Bojong, Kec. Karangtengah, Kab. Cianjur, Provinsi Jawa Barat",
  provinsi: "Jawa Barat",
  kota: "Cianjur",
  landArea: 96,
  buildingArea: 87,
  certificateType: "SHM",
  description:
  `- 6 menit dari Terminal Rawabango
- 9 menit dari Ramayana Cianjur
- 10 menit dari SMK Taruna Bhakti
- 12 menit dari RSUD Cianjur Kelas B
- 14 menit dari Alun-alun Cibalagung`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1d4hZ0sK3UA_BlkPP0tOUNPCpg4h2MJS6"),
    getDriveImageUrl("https://drive.google.com/open?id=1IsROOH7jeBGNWpF7RTPYzM-I_V_xZOKF"),
    getDriveImageUrl("https://drive.google.com/open?id=13lUku_dkQgByWo7Bw_pjzRvdj-IKySQn"),
  ],
  endPrice: 167382480,
    tanggalLelang: "2027-02-01",
    batasWaktuLelang: "-",
    jamLelang: "09:30 WIB",
},
  {
  id: "RLI_ELP_0436", // <-- PT. MAKMUR ARTHA CEMERLANG (Pabrik, Gudang & Kantor)
  title: "SEGERA LELANG PABRIK, GUDANG & KANTOR",
  isHidden: true,
  type: "Pabrik",
  location: "Jl. Raya Kebonagung No. 118, Desa Kebonagung, Kec. Puri, Kab. Mojokerto",
  provinsi: "Jawa Timur",
  kota: "Mojokerto",
  landArea: 9448,
  buildingArea: 7212,
  certificateType: "SHM",
  description:
  `- 7 menit dari Pasar Dlanggu
- 10 menit dari Aston Mojokerto Hotel
- 15 menit dari RS Dian Husada Mojokerto
- 21 menit dari Stadion Gelora Gajah Mada
- 28 menit dari Gerbang Tol Gedeg`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1P2V6KqTuCXquqpGm_kwD5wZrNJ_Up88d"),
    getDriveImageUrl("https://drive.google.com/open?id=1p1w2t6ex_g_5DawHesW23kZZvANjEVor"),
    getDriveImageUrl("https://drive.google.com/open?id=1ieRdvOXwIUXsHKBpUyM7rKdt88zpjFgu"),
    getDriveImageUrl("https://drive.google.com/open?id=1WdZSpTLJA-58phO0gKaY2YmB1fjN0oMC"),
    getDriveImageUrl("https://drive.google.com/open?id=1gbg9touHpkmOJKCZ0JgQdIJC7F4yslmN"),
    getDriveImageUrl("https://drive.google.com/open?id=1yTJoBZkQn--ZJ1dfQe_ZsSKj_bzA0Cqz"),
    getDriveImageUrl("https://drive.google.com/open?id=1q084ktuoGN34hgNcd190WQvC70PhTIT7"),
    getDriveImageUrl("https://drive.google.com/open?id=13MsVi7YtLI-rn_RPBJRFDtgl0uOMRlEI"),
  ],
  endPrice: 34792699741,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0435", // <-- PT. KARYA BERSAMA SUKSES (Kantor & Bengkel)
  title: "SEGERA LELANG KANTOR & BENGKEL",
  isHidden: true,
  type: "Komersial",
  location: "Jl. Kutorejo - Bangsal, Desa Karangdiyeng, Kec. Kutorejo, Kab. Mojokerto",
  provinsi: "Jawa Timur",
  kota: "Mojokerto",
  landArea: 14163,
  buildingArea: 411,
  certificateType: "SHM",
  description:
  `- 3 menit dari Pasar Kutorejo
- 11 menit dari RS Sido Waras
- 13 menit dari Polres Mojokerto
- 14 menit dari Stadion Gelora Gajah Mada
- 35 menit dari Gerbang Tol Penompo`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1edMSrKG_2eNmWEhAftC3rNQ4vT-w-qsz"),
    getDriveImageUrl("https://drive.google.com/open?id=1vwO9lc1eIzGBfO54aonJl-rLpq4Drh17"),
    getDriveImageUrl("https://drive.google.com/open?id=1lh9DxwrOcS9DharJdpaXrr9KJfXOUW9o"),
  ],
  endPrice: 4227170000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0434", // <-- PT. INOVASI EKOLOGI INTERNASIONAL (5 Bidang Tanah Kosong)
  title: "SEGERA LELANG 5 BIDANG TANAH KOSONG",
  isHidden: true,
  type: "Tanah",
  location: "Jl. Pulau Menjangan, Subak Padangkeling, Kel. Banyuning, Kec. Buleleng, Kab. Buleleng, Prov. Bali",
  provinsi: "Bali",
  kota: "Buleleng",
  landArea: 13880,
  buildingArea: 0,
  certificateType: "SHM",
  description:
  `- 4 menit dari SMPN 5 Singaraja
- 7 menit dari RSU Karya Dharma Husada
- 8 menit dari Taman Kota Singaraja
- 10 menit dari Universitas Pendidikan Ganesha
- 14 menit dari Pantai Kerobokan Singaraja`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1uMVSQN30N7eHlPqekwBXtz4muu7xmnes"),
    getDriveImageUrl("https://drive.google.com/open?id=1AoF3lrjyCsOgGpb-lzQ3I9-EFk6Crgem"),
    getDriveImageUrl("https://drive.google.com/open?id=1jrOVQ5FPRR3HMvZSQCoAoNYMnF0_1Fyd"),
    getDriveImageUrl("https://drive.google.com/open?id=1DwdJvZ2iSSyPhFTCPIPO77U5xqZp4twJ"),
    getDriveImageUrl("https://drive.google.com/open?id=1BfkBhEcUiRlhx9EAOwEe1IyNu9sfwrmW"),
  ],
  endPrice: 4164000000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0433", // <-- PT. MAKMUR ARTHA CEMERLANG (Satu Unit Ruko)
  title: "SEGERA LELANG SATU UNIT RUKO",
  isHidden: true,
  type: "Ruko",
  location: "Komp. Ruko Grand Ampera No. 8E, Jalan Maulana Hasanuddin, Kel. Poris Gaga, Kec. Batuceper, Kota Tangerang",
  provinsi: "Banten",
  kota: "Tangerang",
  landArea: 67,
  buildingArea: 244,
  certificateType: "SHGB",
  description:
  `- 2 menit dari Stasiun Poris
- 5 menit dari Polsek Batu Ceper
- 8 menit dari Gerbang Tol Tanah Tinggi 1
- 10 menit dari Fave Hotel Tangerang
- 11 menit dari RS EMC Tangerang`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1Z8vW18NqXLTeMCfdf8B3dep4zw5ObNyH"),
    getDriveImageUrl("https://drive.google.com/open?id=1XSrYzkvxJYfAUYMhBWuurS7TV8KJux9w"),
    getDriveImageUrl("https://drive.google.com/open?id=1_7umLfgHkHpz-SBPXXR9M3fkQLrfBxaV"),
    getDriveImageUrl("https://drive.google.com/open?id=1aD4LU_sN4cjmGAbKRsCuLA2lQT-csdn1"),
    getDriveImageUrl("https://drive.google.com/open?id=1DaX9gm_70ZJ0TwfXT4qTWhaDK7UCbBCB"),
  ],
  endPrice: 3206252000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0432", // <-- SUGIHARTO (Gudang & Toko)
  title: "SEGERA LELANG GUDANG & TOKO",
  isHidden: true,
  type: "Gudang",
  location: "Jl. Jawa RT.001 RW.007, Kel. Jombatan, Kec. Jombang, Kab. Jombang, Prov. Jawa Timur",
  provinsi: "Jawa Timur",
  kota: "Jombang",
  landArea: 1390,
  buildingArea: 1233,
  certificateType: "SHM",
  description:
  `- 4 menit dari MAN 8 Jombang
- 5 menit dari Stasiun Jombang
- 6 menit dari Alun-Alun Jombang
- 8 menit dari Puskesmas Jabon Jombang
- 11 menit dari Pasar Peterongan Jombang`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1XGyr9jTk_MHKfRiqvDnKFL-kCaH79gfs"),
    getDriveImageUrl("https://drive.google.com/open?id=1iqnwOfRmDElv8D8SUHkcRlYCTRLj2Uwh"),
    getDriveImageUrl("https://drive.google.com/open?id=1u0PrNc2VZq4WBsJBknB_V7aES9aTBDCZ"),
  ],
  endPrice: 2950000000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0431", // <-- PT. MAKMUR ARTHA CEMERLANG (Unit Ruko 4 Lantai)
  title: "AGUNAN LELANG UNIT RUKO 4 LANTAI",
  isHidden: true,
  type: "Ruko",
  location: "Jalan Pantai Indah Barat Komplek Toho Blok B No. 26, Kel. Kapuk Muara, Kec. Penjaringan, Kota Jakarta Utara",
  provinsi: "DKI Jakarta",
  kota: "Jakarta Utara",
  landArea: 61,
  buildingArea: 223,
  certificateType: "SHGB",
  description:
  `- 8 menit dari Bina Bangsa School PIK
- 11 menit dari PIK Avenue
- 11 menit dari RSUD Cengkareng
- 11 menit dari Gerbang Tol Kamal 1
- 15 menit dari Garden House PIK`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1MGK8IMi8g-7XuXPUTAOpDq2rc0ePuhT3"),
    getDriveImageUrl("https://drive.google.com/open?id=13N8kMXe8XkXA7ZrN-RQd_IYD_Glx19DG"),
    getDriveImageUrl("https://drive.google.com/open?id=1KvskZmpgnLJzwz1V40-kiPFF_KrvpFx4"),
  ],
  endPrice: 2912614000,
    tanggalLelang: "2027-01-20",
    batasWaktuLelang: "-",
    jamLelang: "13:50 WIB",
},
{
  id: "RLI_ELP_0430", // <-- PT. BKP MITRA SINERGI (Villa Kawasan Wisata)
  title: "AGUNAN LELANG VILLA KAWASAN WISATA",
  isHidden: true,
  type: "Rumah",
  location: "Jl. Raya Puncak Kp.Cibogo 2, RT 003 RW 005, Kelurahan Cipayung, Kec. Megamendung, Kabupaten Bogor, Provinsi Jawa Barat",
  provinsi: "Jawa Barat",
  kota: "Bogor",
  landArea: 1475,
  buildingArea: 206,
  certificateType: "SHM",
  description:
  `- 7 menit dari Danamon University
- 7 menit dari Vimala Hills
- 10 menit dari Cimory Riverside
- 11 menit dari RS Ciawi
- 16 menit dari Gerbang Tol Ciawi Selatan`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1BMMrF4EOCEZIrYZcFJvV7aIj6g8C2ZgA"),
    getDriveImageUrl("https://drive.google.com/open?id=1z99cW-x8Q3SXUKiUMeCnYCM0rtzDdY7O"),
    getDriveImageUrl("https://drive.google.com/open?id=1eMJ-vbHkqVyxrx5uYYvdiFnibUWDOZMt"),
    getDriveImageUrl("https://drive.google.com/open?id=1HDBLorBLThK154AydbBmRba12lBCEgwU"),
    getDriveImageUrl("https://drive.google.com/open?id=1c7TpyPEUMQOjAH-6l0vaUvTJuIcRWY-_"),
    getDriveImageUrl("https://drive.google.com/open?id=1otdagMW4a4vcxXcu4kgmqz65TYPvExYC"),
  ],
  endPrice: 2700000000,
    tanggalLelang: "2027-02-03",
    batasWaktuLelang: "-",
    jamLelang: "09:30 WIB",
},
{
  id: "RLI_ELP_0429", // <-- DENNY SETIABUDI W
  title: "AGUNAN LELANG HUNIAN 1 LANTAI STRATEGIS",
  isHidden: true,
  type: "Rumah",
  location: "Komplek Perumahan Pondok Rosan, Jalan Raya Pondok Rosan No. 16, Kel. Babatan, Kec. Wiyung (dh. Kec. Karangpilang), Kota Surabaya",
  provinsi: "Jawa Timur",
  kota: "Surabaya",
  landArea: 250,
  buildingArea: 162,
  certificateType: "SHM",
  description:
  `- 4 menit dari RS Wijaya Surabaya
- 9 menit dari Golf Graha Famili
- 8 menit dari Gerbang Tol Gunung Sari 2
- 10 menit dari Pakuwon Mall Surabaya
- 21 menit dari Universitas Ciputra Surabaya`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1e9zDjbUXhZeABiFgJcAAMSXIOB8O8zUE"),
    getDriveImageUrl("https://drive.google.com/open?id=1EPtvPL0yy47RMHqmnYfAGR3bieiDYpgx"),
  ],
  endPrice: 2553000000,
    tanggalLelang: "2027-01-13",
    batasWaktuLelang: "-",
    jamLelang: "10:30 WIB",
},
{
  id: "RLI_ELP_0428", // <-- PT. BAKTI KARSA PUTRA (Rumah Tiga Lantai)
  title: "AGUNAN LELANG RUMAH TIGA LANTAI",
  isHidden: true,
  type: "Rumah",
  location: "Jl. Kesehatan Bawah (dh. Gang H. Salim) No. 104, RT 008 RW 006, Kel. Bintaro, Kec. Pesanggrahan, Kota Jakarta Selatan",
  provinsi: "DKI Jakarta",
  kota: "Jakarta Selatan",
  landArea: 274,
  buildingArea: 378.3,
  certificateType: "SHM",
  description:
  `- 3 menit dari RS Dr. Sutoyo
- 5 menit dari SMA Labschool Bintaro
- 7 menit dari Bintaro Plaza
- 9 menit dari Stasiun Pondok Ranji
- 14 menit dari Pondok Indah Mall`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1C8ctmyesHaokis3IW4Un4eTXtdeAolBY"),
    getDriveImageUrl("https://drive.google.com/open?id=1N0sDUZ0ij7w3jlOKJU7338bc8e2JwXU6"),
    getDriveImageUrl("https://drive.google.com/open?id=1mbs9XsJr2eMefQhErHvMFIeNTn85Bfsz"),
    getDriveImageUrl("https://drive.google.com/open?id=1Y1xDVRnrrxprK9qxAryo3dO3QaS_2sad"),
    getDriveImageUrl("https://drive.google.com/open?id=1GhHMVwiEEcyMN1rmlgozh6CMmtDoQtT4"),
    getDriveImageUrl("https://drive.google.com/open?id=1ujMcRENs77H2YTSwadHzFm5BVzUYrU1F"),
    getDriveImageUrl("https://drive.google.com/open?id=1YuHxr3hFiN99KhLeLVcX7Pd4MqAmL-_2"),
  ],
  endPrice: 2514000000,
    tanggalLelang: "2027-01-27",
    batasWaktuLelang: "-",
    jamLelang: "10:15 WIB",
},
{
  id: "RLI_ELP_0427", // <-- PT. BAKTI KARSA PUTRA (Hunian Tiga Lantai)
  title: "SEGERA LELANG HUNIAN TIGA LANTAI",
  isHidden: true,
  type: "Rumah",
  location: "Jl. Kesehatan Bawah (dh. Gang H. Salim) No. 40, RT 008 RW 006, Kel. Bintaro, Kec. Pesanggrahan, Kota Jakarta Selatan",
  provinsi: "DKI Jakarta",
  kota: "Jakarta Selatan",
  landArea: 165,
  buildingArea: 425,
  certificateType: "SHM",
  description:
  `- 3 menit dari RS Dr. Sutoyo
- 5 menit dari SMA Labschool Bintaro
- 7 menit dari Bintaro Plaza
- 9 menit dari Stasiun Pondok Ranji
- 14 menit dari Pondok Indah Mall`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1HDtFqnLeViACbqKKTvD3nohieuRSOU0U"),
    getDriveImageUrl("https://drive.google.com/open?id=1rzhiJmDSH5XD0h44JUKIA8XY4cImhpuv"),
    getDriveImageUrl("https://drive.google.com/open?id=1ZiEwjf250lfNQc69uK6UjXTbxLC-la4J"),
    getDriveImageUrl("https://drive.google.com/open?id=1331GlcxNO18fTySyRY5Q41hQ2W0X4Qna"),
    getDriveImageUrl("https://drive.google.com/open?id=1w6dQ2IaIweFmjnACL1nbwgkgCzp7lrBh"),
  ],
  endPrice: 2188000000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0426", // <-- PT. WIDYA SHINTA ABADI (Rumah Kost 25 Pintu)
  title: "SEGERA LELANG RUMAH KOST 25 PINTU",
  isHidden: true,
  type: "Rumah",
  location: "Gang Taslim No. 8 RT 009 RW 010, Bidara Cina, Jatinegara, Jakarta Timur",
  provinsi: "DKI Jakarta",
  kota: "Jakarta Timur",
  landArea: 520,
  buildingArea: 747,
  certificateType: "SHM",
  description:
  `- 5 menit dari Mall Bassura
- 6 menit dari RS Hermina Jatinegara
- 8 menit dari Stasiun Jatinegara
- 8 menit dari Terminal Cawang
- 11 menit dari Gerbang Tol Jatinegara`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1Q5z6nIP0SP2dxFN5aEH9zOPZ6zLRTKv1"),
    getDriveImageUrl("https://drive.google.com/open?id=1ODhC483-SFlrATz5LbSrs7J_Kx1E_Yqo"),
    getDriveImageUrl("https://drive.google.com/open?id=1WouowHUtVMIANwf4ZdNgTGVgZP2U8fQP"),
  ],
  endPrice: 2171000000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0425", // <-- SUGIHARTO (Gudang & Rumah Tinggal)
  title: "AGUNAN LELANG GUDANG & RUMAH TINGGAL",
  isHidden: true,
  type: "Gudang",
  location: "Jl. Jawa RT.001 RW.007, Kel. Jombatan, Kec. Jombang, Kab. Jombang, Prov. Jawa Timur",
  provinsi: "Jawa Timur",
  kota: "Jombang",
  landArea: 865,
  buildingArea: 1115,
  certificateType: "SHM",
  description:
  `- 4 menit dari MAN 8 Jombang
- 5 menit dari Stasiun Jombang
- 6 menit dari Alun-Alun Jombang
- 8 menit dari Puskesmas Jabon Jombang
- 11 menit dari Pasar Peterongan Jombang`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1BDSYMhVdw2HyPMJwiw9tjmHMXBs4Kv_J"),
    getDriveImageUrl("https://drive.google.com/open?id=1JEc9LjWBFjR5AoJcOUr1sn_CyOYboEjP"),
    getDriveImageUrl("https://drive.google.com/open?id=1K89z2Z2FFJxPy4GKywGgTrJNK7KCX7PJ"),
    getDriveImageUrl("https://drive.google.com/open?id=13FlmBbTOmTm-UnCIcnt4OGbWWcoFsNQz"),
    getDriveImageUrl("https://drive.google.com/open?id=1k-FCh99cVVnuDEbST9SDnAQcmETPARrm"),
    getDriveImageUrl("https://drive.google.com/open?id=1h8K112UptoR1q7X2A7SEuzS1w1EA1-iE"),
    getDriveImageUrl("https://drive.google.com/open?id=1PcU4s5AEUXVBs_HNgmA4Gi1VCHqJ8GiO"),
    getDriveImageUrl("https://drive.google.com/open?id=1RKS8ivL7fqYGrlRQS8NGYkGoZiI87m9i"),
    getDriveImageUrl("https://drive.google.com/open?id=1sjz0xO7Ognn_vVOP7D14E78rFmAix8C4"),
    getDriveImageUrl("https://drive.google.com/open?id=1hoJLIVs6s0VBHRIJGjZFPFA8sspaw430"),
  ],
  endPrice: 2050000000,
    tanggalLelang: "2027-04-01",
    batasWaktuLelang: "-",
    jamLelang: "10:00 WIB",
},
{
  id: "RLI_ELP_0424", // <-- PT. INOVASI EKOLOGI INTERNASIONAL (Tanah Sawah)
  title: "SEGERA LELANG TANAH SAWAH",
  isHidden: true,
  type: "Tanah",
  location: "Jl. Tribrata Barat, Kel. Paket Agung, Kec. Buleleng, Kab. Buleleng, Prov. Bali",
  provinsi: "Bali",
  kota: "Buleleng",
  landArea: 5735,
  buildingArea: 0,
  certificateType: "SHM",
  description:
  `- 2 menit dari Taman Bung Karno
- 9 menit dari SMKN 1 Sukasada
- 9 menit dari RS Balimed Buleleng
- 10 menit dari Universitas Pendidikan Ganesha
- 19 menit dari Pantai Kerobokan Singaraja`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1WKEuKPz37sFaPcV_8MieWevIWaA4mwvr"),
    getDriveImageUrl("https://drive.google.com/open?id=1tFvoLvMX46vzR0vbb1w9rF-f1SOADqMu"),
    getDriveImageUrl("https://drive.google.com/open?id=1NQ7iDj3XwbuVWNavKX9U-KgQepEudxP8"),
  ],
  endPrice: 1950000000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0423", // <-- PT. BUMIWARNA AGUNGPERKASA (Kondominium No. 1417)
  title: "SEGERA LELANG UNIT KONDOMINIUM MEWAH",
  isHidden: true,
  type: "Apartemen",
  location: "Pullman Bali The Legian Nirwana Suites, Wing 1 Lt. IV No. 1417, Jl. Melati No. 1, Kel. Legian, Kec. Kuta, Kab. Badung, Provinsi Bali",
  provinsi: "Bali",
  kota: "Badung",
  landArea: 0,
  buildingArea: 43.7,
  certificateType: "SHMASRS",
  description:
  `- 1 menit dari Pantai Kuta Bali
- 2 menit dari Beach Walk Shopping Center
- 4 menit dari Pantai Legian Bali
- 15 menit dari Mal Bali Galeria
- 22 menit dari Bandara I Gusti Ngurah Rai`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1N2U0IABJhZZ3R4BO6330oGNoSOHBL2HD"),
    getDriveImageUrl("https://drive.google.com/open?id=1LTeMcuLuWBM4Z1n2_jfP2z4Dvxq3mYXo"),
    getDriveImageUrl("https://drive.google.com/open?id=16RXcPpiNBJfL05qoobd721mo5L2FpkTY"),
    getDriveImageUrl("https://drive.google.com/open?id=1h7CV_FudOPFz9KytX9_A7YXI9gdD71IP"),
  ],
  endPrice: 1887800000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0422", // <-- PT. BUMIWARNA AGUNGPERKASA (Kondotel No. 1415)
  title: "SEGERA LELANG UNIT KONDOTEL MEWAH",
  isHidden: true,
  type: "Apartemen",
  location: "Pullman Bali The Legian Nirwana Suites, Wing 1 Lt. IV No. 1415, Jl. Melati No. 1, Kel. Legian, Kec. Kuta, Kab. Badung, Provinsi Bali",
  provinsi: "Bali",
  kota: "Badung",
  landArea: 0,
  buildingArea: 43.7,
  certificateType: "SHMASRS",
  description:
  `- 1 menit dari Pantai Kuta Bali
- 2 menit dari Beach Walk Shopping Center
- 4 menit dari Pantai Legian Bali
- 15 menit dari Mal Bali Galeria
- 22 menit dari Bandara I Gusti Ngurah Rai`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=15bCUzrXYdUojUwgZhUg1ZVVhZ-WvXiCi"),
    getDriveImageUrl("https://drive.google.com/open?id=1pzd9_rXjB5ldKWxb03HwfHjOblHyZE2l"),
    getDriveImageUrl("https://drive.google.com/open?id=1LHOHeLHpIezaSxqh5c8k0klXC1H6lssb"),
    getDriveImageUrl("https://drive.google.com/open?id=1oB7-LI3mt_9o248z8yJYkp52Sx-VDIyU"),
  ],
  endPrice: 1887800000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0421", // <-- CV. PUTRA TUNGGAL GALAXY
  title: "AGUNAN LELANG TANAH KAVLING",
  isHidden: true,
  type: "Tanah",
  location: "Kel. Lidah Kulon, Kec. Lakarsantri, Kota Surabaya, Provinsi Jawa Timur",
  provinsi: "Jawa Timur",
  kota: "Surabaya",
  landArea: 812,
  buildingArea: 0,
  certificateType: "SHM",
  description:
  `- 2 menit dari Merlion Statue Citraland
- 3 menit dari Sekolah Ciputra
- 5 menit dari Graha Unesa
- 9 menit dari Pakuwon Trade Center
- 16 menit dari Gerbang Tol Kota Satelit`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1pwvu3uuPbgXQ-F4j2G8YN9BMnPYX4vWd"),
    getDriveImageUrl("https://drive.google.com/open?id=1h5xXQLxfrcpzXdpqUdG6saXO8LNhCZ4r"),
    getDriveImageUrl("https://drive.google.com/open?id=1OlD-pLjn7mAjdbgeP0VZXR-JV00VRH5W"),
    getDriveImageUrl("https://drive.google.com/open?id=1Qn8D4vlRtRrsldrB9HQHGnPRFTC2o5BP"),
    getDriveImageUrl("https://drive.google.com/open?id=1nQanfB5bb9ZywdfT98-3GW_URFYsDRst"),
    getDriveImageUrl("https://drive.google.com/open?id=1mOnEMgS08Ue8M74c87RV61mG7i7o8gWj"),
    getDriveImageUrl("https://drive.google.com/open?id=1O2IMBPTxRIv4MX_xIcnPiGzKizSIjSMI"),
    getDriveImageUrl("https://drive.google.com/open?id=1DwGVA9jPWPS-PdfYy5UBmfCL2XKLahQZ"),
  ],
  endPrice: 1800000000,
    tanggalLelang: "2027-01-21",
    batasWaktuLelang: "-",
    jamLelang: "10:00 WIB",
},
{
  id: "RLI_ELP_0420", // <-- PT. KARYA BERSAMA SUKSES (Hunian Bergaya Klasik)
  title: "SEGERA LELANG HUNIAN BERGAYA KLASIK",
  isHidden: true,
  type: "Rumah",
  location: "Kompleks Perumahan Sidosermo Indah, Jl. Sidosermo Indah II No. 29, Kel. Sidosermo, Kec. Wonocolo, Kota Surabaya",
  provinsi: "Jawa Timur",
  kota: "Surabaya",
  landArea: 300,
  buildingArea: 250,
  certificateType: "SHM",
  description:
  `- 5 menit dari Plasa Marina Surabaya
- 9 menit dari RS Premier Surabaya
- 10 menit dari Royal Plaza
- 13 menit dari Kawasan Industri SIER
- 15 menit dari Gerbang Tol Berbek 1`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1Rc0j-d9f_pymYBNit1Sz2L5BZKxphjoj"),
    getDriveImageUrl("https://drive.google.com/open?id=1N5tw3WrCRgv8wcD6MNaqTXzIKMXGWbsH"),
    getDriveImageUrl("https://drive.google.com/open?id=159Io6gxxt-20b7YlDvVYCkndBOj0LGV7"),
    getDriveImageUrl("https://drive.google.com/open?id=12RZNGdoUk7SAe_gvLE6LkU4j3wuKGxMO"),
  ],
  endPrice: 1739000000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0419", // <-- DADANG ARIP
  title: "SEGERA LELANG RUMAH & KANTOR",
  isHidden: true,
  type: "Rumah",
  location: "Babakan Jati RT 002 RW 001, Kel. Adiarsa Timur, Kec. Karawang Timur, Kab. Karawang",
  provinsi: "Jawa Barat",
  kota: "Karawang",
  landArea: 202,
  buildingArea: 268,
  certificateType: "SHM",
  description:
  `- 7 menit dari Summarecon Mall Karawang
- 7 menit dari RS Hermina Karawang
- 8 menit dari Terminal Klari
- 12 menit dari Gerbang Tol Karawang Timur 1
- 16 menit dari Mercure Karawang`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1ElNLaS5wUarho9skq7iXhJV7DbNRyW6o"),
    getDriveImageUrl("https://drive.google.com/open?id=1TRreXBThW7M1kiTnO9WEdUSuN4G_rDdG"),
    getDriveImageUrl("https://drive.google.com/open?id=1FR_7sqGRUejw9A72RaZXwmpHjbqLnb23"),
  ],
  endPrice: 1316800000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0418", // <-- PT. BUMIWARNA AGUNGPERKASA (Unit Kantor Mezzanine)
  title: "SEGERA LELANG UNIT KANTOR MEZZANINE",
  isHidden: true,
  type: "Komersial",
  location: "Rasuna Office Park Lantai LDA No. AR-08, Blok Podium Utara, Jl. Taman Rasuna Selatan, Kel. Menteng Atas, Kec. Setiabudi, Kota Jakarta Selatan",
  provinsi: "DKI Jakarta",
  kota: "Jakarta Selatan",
  landArea: 0,
  buildingArea: 22.41,
  certificateType: "SHMASRS",
  description:
  `- 1 menit dari Apartemen Taman Rasuna
- 5 menit dari RS Mayapada Kuningan
- 9 menit dari Mall Kota Kasablanka
- 11 menit dari Stasiun LRT Dukuh Atas
- 13 menit dari Stasiun Manggarai`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1HSOb1kg3-fckvcT03LNJAO7jVF3Leg-j"),
    getDriveImageUrl("https://drive.google.com/open?id=1EGdTrE8VO_AvOsPiAjQCWWQikO384csF"),
    getDriveImageUrl("https://drive.google.com/open?id=1JgGvlv2Dw8MdY64QrLk6NarSKwR70osZ"),
    getDriveImageUrl("https://drive.google.com/open?id=1J0HkXwFzpXDft_syZB0wILeCBp8cqAFX"),
  ],
  endPrice: 1151900000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0417", // <-- PT. QANARBA HARIFUNI ENERGY (4 Unit Toko)
  title: "SEGERA LELANG 4 UNIT TOKO",
  isHidden: true,
  type: "Ruko",
  location: "Jalan Jatikramat Indah II RT. 005 RW. 011, Kel. Jatikramat, Kec. Jatiasih, Kota Bekasi, Provinsi Jawa Barat",
  provinsi: "Jawa Barat",
  kota: "Bekasi",
  landArea: 616,
  buildingArea: 208,
  certificateType: "SHM",
  description:
  `- 8 menit dari RS Masmitra
- 8 menit dari Perum Sigma Residence Jatimakmur
- 9 menit dari Ponpes Modern Al-Hassan
- 13 menit dari Pintu Tol Jatiasih 1
- 22 menit dari Plaza Pondok Gede`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=11Pmgp4WBf2Vp6GC4PqFAOSBNipfaq17_"),
    getDriveImageUrl("https://drive.google.com/open?id=1Eb__yLzMNPr9qrHynMmGYmq4j9mFccQ6"),
    getDriveImageUrl("https://drive.google.com/open?id=1pM_DB-QjzKRfs5jkG6AK_NJFVTgZOpTV"),
  ],
  endPrice: 1136000000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0416", // <-- TRANITA AYU MANDASARI (Kios Tiga Lantai Strategis)
  title: "AGUNAN LELANG KIOS TIGA LANTAI STRATEGIS",
  isHidden: true,
  type: "Ruko",
  location: "Jalan Jetis Kulon I No. 2, Kel. Wonokromo, Kec. Wonokromo, Kota Surabaya",
  provinsi: "Jawa Timur",
  kota: "Surabaya",
  landArea: 90,
  buildingArea: 234,
  certificateType: "SHM",
  description:
  `- 1 menit dari Royal Plaza
- 3 menit dari Stasiun Wonokromo
- 4 menit dari RS Islam Surabaya
- 6 menit dari Universitas Negeri Surabaya
- 9 menit dari Jatim Expo Surabaya`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1WKEzh779THwiV-chbHAlmFWLFwG-5evH"),
    getDriveImageUrl("https://drive.google.com/open?id=1HIcCxeizqtCbCds-c8xTPTe4-JvFDEn_"),
    getDriveImageUrl("https://drive.google.com/open?id=1U3_RMr_AWC-cp5mnlwyxL34fNWMNvMlT"),
  ],
  endPrice: 1050000000,
    tanggalLelang: "2027-01-13",
    batasWaktuLelang: "-",
    jamLelang: "09:20 WIB",
},
{
  id: "RLI_ELP_0415", // <-- PT. WIDYA SHINTA ABADI (Tanah Kosong)
  title: "AGUNAN LELANG TANAH KOSONG",
  isHidden: true,
  type: "Tanah",
  location: "Jl. Raya Magetan - Maospati KM 3, Desa Purwosari, Kec. Magetan, Kab. Magetan",
  provinsi: "Jawa Timur",
  kota: "Magetan",
  landArea: 1440,
  buildingArea: 0,
  certificateType: "SHM",
  description:
  `- 1 menit dari Pasar Jengglong
- 3 menit dari Magetan Park (Waterpark)
- 7 menit dari Terminal Magetan
- 8 menit dari Alun-Alun Kab. Magetan
- 37 menit dari Telaga Sarangan`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=14Up16gDi_cxmQd-WG--ARzriH8FIlL-H"),
    getDriveImageUrl("https://drive.google.com/open?id=1ZNn6evR2Ez1W0eVOrNFFJAay5J-K7p_d"),
    getDriveImageUrl("https://drive.google.com/open?id=1YBT9CVSVCYBYkDAXtsyJS5y6yuEVF8EuC"),
  ],
  endPrice: 792000000,
    tanggalLelang: "2027-01-20",
    batasWaktuLelang: "-",
    jamLelang: "10:25 WIB",
},
{
  id: "RLI_ELP_0414", // <-- PT. INOVASI EKOLOGI INTERNASIONAL (Tanah Kosong)
  title: "SEGERA LELANG TANAH KOSONG",
  isHidden: true,
  type: "Tanah",
  location: "Desa Petandakan, Kec. Buleleng, Kab. Buleleng, Prov. Bali",
  provinsi: "Bali",
  kota: "Buleleng",
  landArea: 4200,
  buildingArea: 0,
  certificateType: "SHM",
  description:
  `- 4 menit dari SMPN 5 Singaraja
- 8 menit dari RSU Karya Dharma Husada
- 9 menit dari Taman Kota Singaraja
- 11 menit dari Universitas Pendidikan Ganesha
- 14 menit dari Pantai Kerobokan Singaraja`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1W_IDwONPVyzn8n4V_aPWoYwNfuTSGBJC"),
    getDriveImageUrl("https://drive.google.com/open?id=1bj3JRtr0kztZasLehRpM7dOHcmzPbynl"),
    getDriveImageUrl("https://drive.google.com/open?id=1Rq2foxs7NwUcuSe6ZeM2g8lnEAB-fo5N"),
  ],
  endPrice: 756000000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0413", // <-- TRANITA AYU MANDASARI (Kios Tiga Lantai)
  title: "SEGERA LELANG KIOS TIGA LANTAI",
  isHidden: true,
  type: "Ruko",
  location: "Jalan Jetis Kulon I No. 4, Kel. Wonokromo, Kec. Wonokromo, Kota Surabaya",
  provinsi: "Jawa Timur",
  kota: "Surabaya",
  landArea: 60,
  buildingArea: 156,
  certificateType: "SHGB",
  description:
  `- 1 menit dari Royal Plaza
- 3 menit dari Stasiun Wonokromo
- 4 menit dari RS Islam Surabaya
- 6 menit dari Universitas Negeri Surabaya
- 9 menit dari Jatim Expo Surabaya`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1VvR6sB5RSkBNXuWBXNmQAgFzwDPt--ha"),
    getDriveImageUrl("https://drive.google.com/open?id=15-OFFq59ADcSAGAivvRMW49rAb239a-2"),
    getDriveImageUrl("https://drive.google.com/open?id=1ve_igGzBMqd_2yO6JuvQemnWt6jba8NP"),
  ],
  endPrice: 706000000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0412", // <-- PT. BKP MITRA SINERGI (Rumah Gaya Klasik)
  title: "AGUNAN LELANG RUMAH GAYA KLASIK",
  isHidden: true,
  type: "Rumah",
  location: "Perum Pamulang Permai I Jalan Permai Raya VII Blok BX 8 No.7, Kel. Pamulang Barat, Kec. Pamulang, Kota Tangerang Selatan, Prov. Banten",
  provinsi: "Banten",
  kota: "Tangerang Selatan",
  landArea: 144,
  buildingArea: 99.5,
  certificateType: "SHM",
  description:
  `- 3 menit dari Universitas Pamulang
- 5 menit dari RSU Kota Tangerang Selatan
- 5 menit dari Pamulang Square
- 13 menit dari Gerbang Tol Pamulang
- 18 menit dari Sekolah Insan Cendekia Madani`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1ARAxYHxYFB5_tsjtjsEI9ZuHDBBQimlR"),
    getDriveImageUrl("https://drive.google.com/open?id=1KLALrkpN70oXZVQ0dvko1jstfcnsWrZr"),
    getDriveImageUrl("https://drive.google.com/open?id=1oBWIw9Vyye3yYlPzbUOYrpln-aEkD3NW"),
  ],
  endPrice: 675000000,
    tanggalLelang: "2027-02-03",
    batasWaktuLelang: "-",
    jamLelang: "09:30 WIB",
},
{
  id: "RLI_ELP_0411", // <-- PT. BKP MITRA SINERGI (Hunian Minimalis)
  title: "AGUNAN LELANG HUNIAN MINIMALIS",
  isHidden: true,
  type: "Rumah",
  location: "Perum. Pinang Indah, Jl. Berlian A.102 No. 19-20, Kel. Sudimara Pinang (dh. Kel. Pinang), Kec. Pinang (dh. Kec. Cipondoh), Kota Tangerang",
  provinsi: "Banten",
  kota: "Tangerang",
  landArea: 120,
  buildingArea: 109,
  certificateType: "SHM",
  description:
  `- 3 menit dari RS Mulya
- 5 menit dari Pasar Modern Graha Raya
- 6 menit dari Gerbang Tol Kunciran 2
- 13 menit dari IKEA Alam Sutera
- 16 menit dari Living World Alam Sutera`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=10ebIxFZ9BzRY0S8BOpSves0pBYiGnt6m"),
    getDriveImageUrl("https://drive.google.com/open?id=1rvcPX_2E3r3UJ24bkmE6ZLge3Le2_dtZ"),
    getDriveImageUrl("https://drive.google.com/open?id=1xSqP-Yfl9fSB4hEn9hyJStSHXhTkZc3C"),
  ],
  endPrice: 547000000,
    tanggalLelang: "2027-02-03",
    batasWaktuLelang: "-",
    jamLelang: "09:30 WIB",
},
{
  id: "RLI_ELP_0410", // <-- KHARIS BUDIYANTO
  title: "SEGERA LELANG RUMAH CLUSTER 1 LANTAI",
  isHidden: true,
  type: "Rumah",
  location: "Perumahan Kota Sutera Cluster Blossomville Blok B.7 No. 2, Kel. Mekarsari, Kec. Rajeg, Kab. Tangerang, Banten",
  provinsi: "Banten",
  kota: "Tangerang",
  landArea: 75,
  buildingArea: 45,
  certificateType: "SHM",
  description:
  `- 6 menit dari Polsek Rajeg
- 10 menit dari SMAN 13 Kab. Tangerang
- 15 menit dari Waterpark Banyu Atis
- 16 menit dari Stadion GMK
- 37 menit dari Gerbang Tol Balaraja Barat`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1jkSCb0v0D-seaKlpjI7QzOKAq0523IMb"),
    getDriveImageUrl("https://drive.google.com/open?id=1jnX9TAnZ84pGUBJJ5tQHEWup-hwyh5MV"),
    getDriveImageUrl("https://drive.google.com/open?id=1JEfqUSgTbeIRPgMXKK4TZSJQ3JRzfS32"),
  ],
  endPrice: 524900000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0409", // <-- YUNIA TRI WULANDARI
  title: "SEGERA LELANG HUNIAN DUA LANTAI",
  isHidden: true,
  type: "Rumah",
  location: "Perum Istana Panti Blok C4, Desa Serut, Kec. Panti, Kab. Jember",
  provinsi: "Jawa Timur",
  kota: "Jember",
  landArea: 72,
  buildingArea: 96,
  certificateType: "SHGB",
  description:
  `- 5 menit dari SMPN 1 Panti
- 8 menit dari Jember Mini Zoo
- 10 menit dari Terminal Tawang Alun Jember
- 11 menit dari RS Umum Kaliwates
- 13 menit dari Jember Roxy Square`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1dtW3LfqlA8oM-Tu8MZCYCSzf3KS0VspB"),
    getDriveImageUrl("https://drive.google.com/open?id=1LFAwvusumE-UNQ2oHjqNjZ5_CnRtreuL"),
    getDriveImageUrl("https://drive.google.com/open?id=12R0E54EhygzbJYd9fPksGSEAYcvXO8-u"),
  ],
  endPrice: 210000000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0408", // <-- HANDRA WAHYUDI LIE
  title: "SEGERA LELANG 1 UNIT KIOS",
  isHidden: true,
  type: "Ruko",
  location: "Harco Mangga Dua Plaza B Lantai II No BII - 67A, Jl. Mangga Dua Abdad, Kel. Mangga Dua Selatan, Kec. Sawah Besar, Kota Jakarta Pusat",
  provinsi: "DKI Jakarta",
  kota: "Jakarta Pusat",
  landArea: 0,
  buildingArea: 14.321,
  certificateType: "SHMASRS",
  description:
  `- 9 menit dari ITC Mangga Dua
- 9 menit dari Stasiun Kp. Bandan
- 12 menit dari SMAN 10 Jakarta
- 14 menit dari Rumah Sakit Husada
- 15 menit dari Gerbang Tol Kemayoran`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1IeGa2i-P3cQPV43RSjwuMCKBkzPlSpQC"),
    getDriveImageUrl("https://drive.google.com/open?id=1VKbZ0zzWlVhh7p-zHmRKRCzbgDmNDPok"),
    getDriveImageUrl("https://drive.google.com/open?id=1QU6H8OXhxmoTXMr_BnY9gFwdsIMDJ4RU"),
    getDriveImageUrl("https://drive.google.com/open?id=1EuTpIpSTdUvqRnHREi6NjqvpOkVdyqPw"),
  ],
  endPrice: 190000000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0407", // <-- AULIA AKBAR
  title: "SEGERA LELANG RUMAH TINGGAL",
  isHidden: true,
  type: "Rumah",
  location: "Perumahan Pancoran Mas Blok E-12A, Desa Pancoran, Kec. Bondowoso, Kab. Bondowoso",
  provinsi: "Jawa Timur",
  kota: "Bondowoso",
  landArea: 102,
  buildingArea: 38,
  certificateType: "SHM",
  description:
  `- 1 menit dari SMKN 4 Bondowoso
- 3 menit dari Pasar Dadapan
- 5 menit dari Polsek Grujugan
- 11 menit dari RSU Bondowoso
- 17 menit dari Universitas Jember (Kampus Bondowoso)`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1xKSqqwvYagzw-Ws-G0zXZNvFsaNu49Y3"),
    getDriveImageUrl("https://drive.google.com/open?id=17Nfje7Y4m9zTvPDZWpFlFy6dqQS4Pckc"),
    getDriveImageUrl("https://drive.google.com/open?id=1voD2KKhZhAz2Gn6lG4qopPsfH4dX1c2z"),
  ],
  endPrice: 110000000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0406", // <-- AGUS SUBAGYO
  title: "SEGERA LELANG HUNIAN MINIMALIS MURAH",
  isHidden: true,
  type: "Rumah",
  location: "Perum Taman Gading Blok Sriti No. 15, Kel. Tegalbesar, Kec. Kaliwates, Kab. Jember",
  provinsi: "Jawa Timur",
  kota: "Jember",
  landArea: 60,
  buildingArea: 30,
  certificateType: "SHGB",
  description:
  `- 8 menit dari SMAN 3 Jember
- 9 menit dari RS Universitas Muhammadiyah Jember
- 12 menit dari Jember City Square
- 12 menit dari Universitas Jember
- 25 menit dari Terminal Tawang Alun Jember`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1BirVmzp_K8AsnefjksyyG5ZMZjr2Bqxq"),
    getDriveImageUrl("https://drive.google.com/open?id=1i4miGgDSPBFQJaxif7H-G2uXqwa1cSKt"),
    getDriveImageUrl("https://drive.google.com/open?id=1wfqBbFpQ3UGIkfGXWf-VdgOxRG4pL28M"),
  ],
  endPrice: 90000000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0405", // <-- BAGUS SATMOKO
  title: "SEGERA LELANG HUNIAN 1 LANTAI",
  isHidden: true,
  type: "Rumah",
  location: "Perum Gebang Wisam Kasuari D 11, Kel. Gebang, Kec. Patrang, Kab. Jember",
  provinsi: "Jawa Timur",
  kota: "Jember",
  landArea: 65,
  buildingArea: 30,
  certificateType: "SHGB",
  description:
  `- 1 menit dari Puskesmas Banjarsengon
- 3 menit dari Monumen Palagan Jumerto
- 5 menit dari SMP Islam Al Baiturrohmah
- 6 menit dari Air Terjun Turbin Jumerto
- 10 menit dari Lippo Plaza Jember`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1pVabEVmSmYMmSRc_d745ZvuMI6_edSVR"),
    getDriveImageUrl("https://drive.google.com/open?id=11b4_1CDVj75v_MARtYz-2D7LTeqPU1XK"),
    getDriveImageUrl("https://drive.google.com/open?id=1EfGPkJdhLMMvMw5XZIF7kKaZa9j-9qwk"),
  ],
  endPrice: 86000000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
  {
  id: "RLI_ELP_0404", // <-- PT. KARYA BERSAMA SUKSES (Kantor & Bengkel)
  title: "AGUNAN LELANG KANTOR & BENGKEL",
  isHidden: true,
  type: "Komersial",
  location: "Jl. Kutorejo - Bangsal, Desa Karangdiyeng, Kec. Kutorejo, Kab. Mojokerto",
  provinsi: "Jawa Timur",
  kota: "Mojokerto",
  landArea: 14163,
  buildingArea: 411,
  certificateType: "SHM",
  description:
  `- 3 menit dari Pasar Kutorejo
- 11 menit dari RS Sido Waras
- 13 menit dari Polres Mojokerto
- 14 menit dari Stadion Gelora Gajah Mada
- 35 menit dari Gerbang Tol Penompo`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1edMSrKG_2eNmWEhAftC3rNQ4vT-w-qsz"),
    getDriveImageUrl("https://drive.google.com/open?id=1vwO9lc1eIzGBfO54aonJl-rLpq4Drh17"),
    getDriveImageUrl("https://drive.google.com/open?id=1lh9DxwrOcS9DharJdpaXrr9KJfXOUW9o"),
  ],
  endPrice: 4227170000,
    tanggalLelang: "2027-01-21",
    batasWaktuLelang: "-",
    jamLelang: "13:45 WIB",
},
{
  id: "RLI_ELP_0403", // <-- PT. INOVASI EKOLOGI INTERNASIONAL (5 Bidang Tanah Kosong)
  title: "SEGERA LELANG 5 BIDANG TANAH KOSONG",
  isHidden: true,
  type: "Tanah",
  location: "Jl. Pulau Menjangan, Subak Padangkeling, Kel. Banyuning, Kec. Buleleng, Kab. Buleleng, Prov. Bali",
  provinsi: "Bali",
  kota: "Buleleng",
  landArea: 13880,
  buildingArea: 0,
  certificateType: "SHM",
  description:
  `- 4 menit dari SMPN 5 Singaraja
- 7 menit dari RSU Karya Dharma Husada
- 8 menit dari Taman Kota Singaraja
- 10 menit dari Universitas Pendidikan Ganesha
- 14 menit dari Pantai Kerobokan Singaraja`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1uMVSQN30N7eHlPqekwBXtz4muu7xmnes"),
    getDriveImageUrl("https://drive.google.com/open?id=1AoF3lrjyCsOgGpb-lzQ3I9-EFk6Crgem"),
    getDriveImageUrl("https://drive.google.com/open?id=1jrOVQ5FPRR3HMvZSQCoAoNYMnF0_1Fyd"),
    getDriveImageUrl("https://drive.google.com/open?id=1DwdJvZ2iSSyPhFTCPIPO77U5xqZp4twJ"),
    getDriveImageUrl("https://drive.google.com/open?id=1BfkBhEcUiRlhx9EAOwEe1IyNu9sfwrmW"),
  ],
  endPrice: 4164000000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0402", // <-- DENNY SETIABUDI W
  title: "SEGERA LELANG HUNIAN 1 LANTAI STRATEGIS",
  isHidden: true,
  type: "Rumah",
  location: "Komplek Perumahan Pondok Rosan, Jalan Raya Pondok Rosan No. 16, Kel. Babatan, Kec. Wiyung (dh. Kec. Karangpilang), Kota Surabaya",
  provinsi: "Jawa Timur",
  kota: "Surabaya",
  landArea: 250,
  buildingArea: 162,
  certificateType: "SHM",
  description:
  `- 4 menit dari RS Wijaya Surabaya
- 9 menit dari Golf Graha Famili
- 8 menit dari Gerbang Tol Gunung Sari 2
- 10 menit dari Pakuwon Mall Surabaya
- 21 menit dari Universitas Ciputra Surabaya`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1e9zDjbUXhZeABiFgJcAAMSXIOB8O8zUE"),
    getDriveImageUrl("https://drive.google.com/open?id=1EPtvPL0yy47RMHqmnYfAGR3bieiDYpgx"),
  ],
  endPrice: 2553000000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0401", // <-- PT. INOVASI EKOLOGI INTERNASIONAL (Tanah Sawah)
  title: "SEGERA LELANG TANAH SAWAH",
  isHidden: true,
  type: "Tanah",
  location: "Jl. Tribrata Barat, Kel. Paket Agung, Kec. Buleleng, Kab. Buleleng, Prov. Bali",
  provinsi: "Bali",
  kota: "Buleleng",
  landArea: 5735,
  buildingArea: 0,
  certificateType: "SHM",
  description:
  `- 2 menit dari Taman Bung Karno
- 9 menit dari SMKN 1 Sukasada
- 9 menit dari RS Balimed Buleleng
- 10 menit dari Universitas Pendidikan Ganesha
- 19 menit dari Pantai Kerobokan Singaraja`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1WKEuKPz37sFaPcV_8MieWevIWaA4mwvr"),
    getDriveImageUrl("https://drive.google.com/open?id=1tFvoLvMX46vzR0vbb1w9rF-f1SOADqMu"),
    getDriveImageUrl("https://drive.google.com/open?id=1NQ7iDj3XwbuVWNavKX9U-KgQepEudxP8"),
  ],
  endPrice: 1950000000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0400", // <-- PT. BUMIWARNA AGUNGPERKASA (Kondominium, No. 1417)
  title: "SEGERA LELANG UNIT KONDOMINIUM MEWAH",
  isHidden: true,
  type: "Apartemen",
  location: "Pullman Bali The Legian Nirwana Suites, Wing 1 Lt. IV No. 1417, Jl. Melati No. 1, Kel. Legian, Kec. Kuta, Kab. Badung, Provinsi Bali",
  provinsi: "Bali",
  kota: "Badung",
  landArea: 0,
  buildingArea: 43.7,
  certificateType: "SHMASRS",
  description:
  `- 1 menit dari Pantai Kuta Bali
- 2 menit dari Beach Walk Shopping Center
- 4 menit dari Pantai Legian Bali
- 15 menit dari Mal Bali Galeria
- 22 menit dari Bandara I Gusti Ngurah Rai`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1N2U0IABJhZZ3R4BO6330oGNoSOHBL2HD"),
    getDriveImageUrl("https://drive.google.com/open?id=1LTeMcuLuWBM4Z1n2_jfP2z4Dvxq3mYXo"),
    getDriveImageUrl("https://drive.google.com/open?id=16RXcPpiNBJfL05qoobd721mo5L2FpkTY"),
    getDriveImageUrl("https://drive.google.com/open?id=1h7CV_FudOPFz9KytX9_A7YXI9gdD71IP"),
  ],
  endPrice: 1887800000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0399", // <-- PT. BUMIWARNA AGUNGPERKASA (Kondotel, No. 1415)
  title: "SEGERA LELANG UNIT KONDOTEL MEWAH",
  isHidden: true,
  type: "Apartemen",
  location: "Pullman Bali The Legian Nirwana Suites, Wing 1 Lt. IV No. 1415, Jl. Melati No. 1, Kel. Legian, Kec. Kuta, Kab. Badung, Provinsi Bali",
  provinsi: "Bali",
  kota: "Badung",
  landArea: 0,
  buildingArea: 43.7,
  certificateType: "SHMASRS",
  description:
  `- 1 menit dari Pantai Kuta Bali
- 2 menit dari Beach Walk Shopping Center
- 4 menit dari Pantai Legian Bali
- 15 menit dari Mal Bali Galeria
- 22 menit dari Bandara I Gusti Ngurah Rai`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=15bCUzrXYdUojUwgZhUg1ZVVhZ-WvXiCi"),
    getDriveImageUrl("https://drive.google.com/open?id=1pzd9_rXjB5ldKWxb03HwfHjOblHyZE2l"),
    getDriveImageUrl("https://drive.google.com/open?id=1LHOHeLHpIezaSxqh5c8k0klXC1H6lssb"),
    getDriveImageUrl("https://drive.google.com/open?id=1oB7-LI3mt_9o248z8yJYkp52Sx-VDIyU"),
  ],
  endPrice: 1887800000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0398", // <-- PT. KARYA BERSAMA SUKSES (Hunian Bergaya Klasik)
  title: "SEGERA LELANG HUNIAN BERGAYA KLASIK",
  isHidden: true,
  type: "Rumah",
  location: "Kompleks Perumahan Sidosermo Indah, Jl. Sidosermo Indah II No. 29, Kel. Sidosermo, Kec. Wonocolo, Kota Surabaya",
  provinsi: "Jawa Timur",
  kota: "Surabaya",
  landArea: 300,
  buildingArea: 250,
  certificateType: "SHM",
  description:
  `- 5 menit dari Plasa Marina Surabaya
- 9 menit dari RS Premier Surabaya
- 10 menit dari Royal Plaza
- 13 menit dari Kawasan Industri SIER
- 15 menit dari Gerbang Tol Berbek 1`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1Rc0j-d9f_pymYBNit1Sz2L5BZKxphjoj"),
    getDriveImageUrl("https://drive.google.com/open?id=1N5tw3WrCRgv8wcD6MNaqTXzIKMXGWbsH"),
    getDriveImageUrl("https://drive.google.com/open?id=159Io6gxxt-20b7YlDvVYCkndBOj0LGV7"),
    getDriveImageUrl("https://drive.google.com/open?id=12RZNGdoUk7SAe_gvLE6LkU4j3wuKGxMO"),
  ],
  endPrice: 1739000000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0396", // <-- PT. BUMIWARNA AGUNGPERKASA (Unit Kantor Mezzanine)
  title: "SEGERA LELANG UNIT KANTOR MEZZANINE",
  isHidden: true,
  type: "Komersial",
  location: "Rasuna Office Park Lantai LDA No. AR-08, Blok Podium Utara, Jl. Taman Rasuna Selatan, Kel. Menteng Atas, Kec. Setiabudi, Kota Jakarta Selatan",
  provinsi: "DKI Jakarta",
  kota: "Jakarta Selatan",
  landArea: 0,
  buildingArea: 22.41,
  certificateType: "SHMASRS",
  description:
  `- 1 menit dari Apartemen Taman Rasuna
- 5 menit dari RS Mayapada Kuningan
- 9 menit dari Mall Kota Kasablanka
- 11 menit dari Stasiun LRT Dukuh Atas
- 13 menit dari Stasiun Manggarai`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1HSOb1kg3-fckvcT03LNJAO7jVF3Leg-j"),
    getDriveImageUrl("https://drive.google.com/open?id=1EGdTrE8VO_AvOsPiAjQCWWQikO384csF"),
    getDriveImageUrl("https://drive.google.com/open?id=1JgGvlv2Dw8MdY64QrLk6NarSKwR70osZ"),
    getDriveImageUrl("https://drive.google.com/open?id=1J0HkXwFzpXDft_syZB0wILeCBp8cqAFX"),
  ],
  endPrice: 1151900000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0395", // <-- PT. QANARBA HARIFUNI ENERGY (4 Unit Toko)
  title: "AGUNAN LELANG 4 UNIT TOKO",
  isHidden: true,
  type: "Ruko",
  location: "Jalan Jatikramat Indah II RT. 005 RW. 011, Kel. Jatikramat, Kec. Jatiasih, Kota Bekasi, Provinsi Jawa Barat",
  provinsi: "Jawa Barat",
  kota: "Bekasi",
  landArea: 616,
  buildingArea: 208,
  certificateType: "SHM",
  description:
  `- 8 menit dari RS Masmitra
- 8 menit dari Perum Sigma Residence Jatimakmur
- 9 menit dari Ponpes Modern Al-Hassan
- 13 menit dari Pintu Tol Jatiasih 1
- 22 menit dari Plaza Pondok Gede`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=11Pmgp4WBf2Vp6GC4PqFAOSBNipfaq17_"),
    getDriveImageUrl("https://drive.google.com/open?id=1Eb__yLzMNPr9qrHynMmGYmq4j9mFccQ6"),
    getDriveImageUrl("https://drive.google.com/open?id=1pM_DB-QjzKRfs5jkG6AK_NJFVTgZOpTV"),
  ],
  endPrice: 1136000000,
    tanggalLelang: "2027-02-02",
    batasWaktuLelang: "-",
    jamLelang: "10:00 WIB",
},
{
  id: "RLI_ELP_0394", // <-- PT. INOVASI EKOLOGI INTERNASIONAL (Tanah Kosong)
  title: "SEGERA LELANG TANAH KOSONG",
  isHidden: true,
  type: "Tanah",
  location: "Desa Petandakan, Kec. Buleleng, Kab. Buleleng, Prov. Bali",
  provinsi: "Bali",
  kota: "Buleleng",
  landArea: 4200,
  buildingArea: 0,
  certificateType: "SHM",
  description:
  `- 4 menit dari SMPN 5 Singaraja
- 8 menit dari RSU Karya Dharma Husada
- 9 menit dari Taman Kota Singaraja
- 11 menit dari Universitas Pendidikan Ganesha
- 14 menit dari Pantai Kerobokan Singaraja`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1W_IDwONPVyzn8n4V_aPWoYwNfuTSGBJC"),
    getDriveImageUrl("https://drive.google.com/open?id=1bj3JRtr0kztZasLehRpM7dOHcmzPbynl"),
    getDriveImageUrl("https://drive.google.com/open?id=1Rq2foxs7NwUcuSe6ZeM2g8lnEAB-fo5N"),
  ],
  endPrice: 756000000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0393", // <-- KHARIS BUDIYANTO
  title: "AGUNAN LELANG RUMAH CLUSTER 1 LANTAI",
  isHidden: true,
  type: "Rumah",
  location: "Perumahan Kota Sutera Cluster Blossomville Blok B.7 No. 2, Kel. Mekarsari, Kec. Rajeg, Kab. Tangerang, Banten",
  provinsi: "Banten",
  kota: "Tangerang",
  landArea: 75,
  buildingArea: 45,
  certificateType: "SHM",
  description:
  `- 6 menit dari Polsek Rajeg
- 10 menit dari SMAN 13 Kab. Tangerang
- 15 menit dari Waterpark Banyu Atis
- 16 menit dari Stadion GMK
- 37 menit dari Gerbang Tol Balaraja Barat`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1jkSCb0v0D-seaKlpjI7QzOKAq0523IMb"),
    getDriveImageUrl("https://drive.google.com/open?id=1jnX9TAnZ84pGUBJJ5tQHEWup-hwyh5MV"),
    getDriveImageUrl("https://drive.google.com/open?id=1JEfqUSgTbeIRPgMXKK4TZSJQ3JRzfS32"),
  ],
  endPrice: 524900000,
    tanggalLelang: "2027-01-12",
    batasWaktuLelang: "-",
    jamLelang: "11:00 WIB",
},
{
  id: "RLI_ELP_0392", // <-- YUNIA TRI WULANDARI
  title: "AGUNAN LELANG HUNIAN DUA LANTAI",
  isHidden: true,
  type: "Rumah",
  location: "Perum Istana Panti Blok C4, Desa Serut, Kec. Panti, Kab. Jember",
  provinsi: "Jawa Timur",
  kota: "Jember",
  landArea: 72,
  buildingArea: 96,
  certificateType: "SHGB",
  description:
  `- 5 menit dari SMPN 1 Panti
- 8 menit dari Jember Mini Zoo
- 10 menit dari Terminal Tawang Alun Jember
- 11 menit dari RS Umum Kaliwates
- 13 menit dari Jember Roxy Square`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1dtW3LfqlA8oM-Tu8MZCYCSzf3KS0VspB"),
    getDriveImageUrl("https://drive.google.com/open?id=1LFAwvusumE-UNQ2oHjqNjZ5_CnRtreuL"),
    getDriveImageUrl("https://drive.google.com/open?id=12R0E54EhygzbJYd9fPksGSEAYcvXO8-u"),
  ],
  endPrice: 210000000,
    tanggalLelang: "2027-01-13",
    batasWaktuLelang: "-",
    jamLelang: "11:00 WIB",
},
{
  id: "RLI_ELP_0391", // <-- AULIA AKBAR
  title: "AGUNAN LELANG RUMAH TINGGAL",
  isHidden: true,
  type: "Rumah",
  location: "Perumahan Pancoran Mas Blok E-12A, Desa Pancoran, Kec. Bondowoso, Kab. Bondowoso",
  provinsi: "Jawa Timur",
  kota: "Bondowoso",
  landArea: 102,
  buildingArea: 38,
  certificateType: "SHM",
  description:
  `- 1 menit dari SMKN 4 Bondowoso
- 3 menit dari Pasar Dadapan
- 5 menit dari Polsek Grujugan
- 11 menit dari RSU Bondowoso
- 17 menit dari Universitas Jember (Kampus Bondowoso)`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1xKSqqwvYagzw-Ws-G0zXZNvFsaNu49Y3"),
    getDriveImageUrl("https://drive.google.com/open?id=17Nfje7Y4m9zTvPDZWpFlFy6dqQS4Pckc"),
    getDriveImageUrl("https://drive.google.com/open?id=1voD2KKhZhAz2Gn6lG4qopPsfH4dX1c2z"),
  ],
  endPrice: 110000000,
    tanggalLelang: "2027-01-14",
    batasWaktuLelang: "-",
    jamLelang: "09:30 WIB",
},
{
  id: "RLI_ELP_0390", // <-- AGUS SUBAGYO
  title: "AGUNAN LELANG HUNIAN MINIMALIS MURAH",
  isHidden: true,
  type: "Rumah",
  location: "Perum Taman Gading Blok Sriti No. 15, Kel. Tegalbesar, Kec. Kaliwates, Kab. Jember",
  provinsi: "Jawa Timur",
  kota: "Jember",
  landArea: 60,
  buildingArea: 30,
  certificateType: "SHGB",
  description:
  `- 8 menit dari SMAN 3 Jember
- 9 menit dari RS Universitas Muhammadiyah Jember
- 12 menit dari Jember City Square
- 12 menit dari Universitas Jember
- 25 menit dari Terminal Tawang Alun Jember`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1BirVmzp_K8AsnefjksyyG5ZMZjr2Bqxq"),
    getDriveImageUrl("https://drive.google.com/open?id=1i4miGgDSPBFQJaxif7H-G2uXqwa1cSKt"),
    getDriveImageUrl("https://drive.google.com/open?id=1wfqBbFpQ3UGIkfGXWf-VdgOxRG4pL28M"),
  ],
  endPrice: 90000000,
    tanggalLelang: "2027-01-13",
    batasWaktuLelang: "-",
    jamLelang: "11:00 WIB",
},
{
  id: "RLI_ELP_0389", // <-- BAGUS SATMOKO
  title: "AGUNAN LELANG HUNIAN 1 LANTAI",
  isHidden: true,
  type: "Rumah",
  location: "Perum Gebang Wisam Kasuari D 11, Kel. Gebang, Kec. Patrang, Kab. Jember",
  provinsi: "Jawa Timur",
  kota: "Jember",
  landArea: 65,
  buildingArea: 30,
  certificateType: "SHGB",
  description:
  `- 1 menit dari Puskesmas Banjarsengon
- 3 menit dari Monumen Palagan Jumerto
- 5 menit dari SMP Islam Al Baiturrohmah
- 6 menit dari Air Terjun Turbin Jumerto
- 10 menit dari Lippo Plaza Jember`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1pVabEVmSmYMmSRc_d745ZvuMI6_edSVR"),
    getDriveImageUrl("https://drive.google.com/open?id=11b4_1CDVj75v_MARtYz-2D7LTeqPU1XK"),
    getDriveImageUrl("https://drive.google.com/open?id=1EfGPkJdhLMMvMw5XZIF7kKaZa9j-9qwk"),
  ],
  endPrice: 86000000,
    tanggalLelang: "2027-01-13",
    batasWaktuLelang: "-",
    jamLelang: "11:00 WIB",
},
{
  id: "RLI_ELP_0388", // <-- HANDRA WAHYUDI LIE
  title: "SEGERA LELANG 1 UNIT KIOS",
  isHidden: true,
  type: "Ruko",
  location: "Harco Mangga Dua Plaza B Lantai II No BII - 67A, Jl. Mangga Dua Abdad, Kel. Mangga Dua Selatan, Kec. Sawah Besar, Kota Jakarta Pusat",
  provinsi: "DKI Jakarta",
  kota: "Jakarta Pusat",
  landArea: 0,
  buildingArea: 14.321,
  certificateType: "SHMASRS",
  description:
  `- 9 menit dari ITC Mangga Dua
- 9 menit dari Stasiun Kp. Bandan
- 12 menit dari SMAN 10 Jakarta
- 14 menit dari Rumah Sakit Husada
- 15 menit dari Gerbang Tol Kemayoran`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1IeGa2i-P3cQPV43RSjwuMCKBkzPlSpQC"),
    getDriveImageUrl("https://drive.google.com/open?id=1VKbZ0zzWlVhh7p-zHmRKRCzbgDmNDPok"),
    getDriveImageUrl("https://drive.google.com/open?id=1QU6H8OXhxmoTXMr_BnY9gFwdsIMDJ4RU"),
    getDriveImageUrl("https://drive.google.com/open?id=1EuTpIpSTdUvqRnHREi6NjqvpOkVdyqPw"),
  ],
  endPrice: 190000000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
  {
  id: "RLI_ELP_0387", // <-- PT. CABI (27 DEBITUR) (Tanah & 12 Unit Ruko)
  title: "SEGERA LELANG TANAH & 12 UNIT RUKO",
  isHidden: true,
  type: "Ruko",
  location: "Jalan Raya Cabang Bungin, Desa Lenggah Jaya, Kecamatan Cabang Bungin Kabupaten Bekasi, Provinsi Jawa Barat",
  provinsi: "Jawa Barat",
  kota: "Bekasi",
  landArea: 14790,
  buildingArea: 720,
  certificateType: "SHM",
  description:
  `- 1 menit dari SPBU Lenggah Jaya
- 3 menit dari Puskesmas Cabangbungin
- 4 menit dari Kantor Kecamatan Cabangbungin
- 11 menit dari Pasar Batujaya
- 15 menit dari SMP Negeri 1 Batujaya`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1x72LdFI9Ppf2uCJYmfAs1p2WOTU_6Zcu"),
    getDriveImageUrl("https://drive.google.com/open?id=1u6k0QmONnRSaXNSdVm5KTFr8BbzjRPnx"),
    getDriveImageUrl("https://drive.google.com/open?id=1ert7oNHe5MXtr1uSh_QL9C8CxYiSPdP0"),
    getDriveImageUrl("https://drive.google.com/open?id=1Gp8VWehH7Wptp7PplYvpRAB8vFZS2hjD"),
    getDriveImageUrl("https://drive.google.com/open?id=1pxjRL9ZANJV4dTaEu2oTJ-tvsoDnT5gE"),
  ],
  endPrice: 9135960000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0386", // <-- CV. MULYO MUKTI MUJUR
  title: "SEGERA LELANG BANGUNAN KANTOR STRATEGIS PUSAT KOTA",
  isHidden: true,
  type: "Komersial",
  location: "Jalan Embong Cerme No. 43 A, Kel. Embong Kaliasin, Kecamatan Genteng, Kota Surabaya, Provinsi Jawa Timur",
  provinsi: "Jawa Timur",
  kota: "Surabaya",
  landArea: 275,
  buildingArea: 189,
  certificateType: "SHGB",
  description:
  `- 2 menit dari Alun-alun Surabaya
- 4 menit dari RS Siloam
- 6 menit dari Stasiun Gubeng
- 9 menit dari Universitas Airlangga (Kampus B)
- 12 menit dari Tunjungan Plaza`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1WYnNd0Hzw7gaDT38UGi3O-5xXd6fGzgz"),
    getDriveImageUrl("https://drive.google.com/open?id=1p8fpBRPz2VPUiSILd5f4IdDMc84P__H5"),
    getDriveImageUrl("https://drive.google.com/open?id=120d1Nnih9Qy6s8Z3wMP7YuwAYPDQ4cQX"),
    getDriveImageUrl("https://drive.google.com/open?id=1VkPYNovye7Zss84AR6NAHgSYMBZ0xOTr"),
    getDriveImageUrl("https://drive.google.com/open?id=1-BajcqaZxV-wDhlRdLs8oOzcSIoNbzDa"),
    getDriveImageUrl("https://drive.google.com/open?id=1DtCd388y3Tly3o-GbUspH9bRIL9oT3Rv"),
    getDriveImageUrl("https://drive.google.com/open?id=1oaBnB1XKqE1u8tyzVkcxWQAe-g_1pyHZ"),
  ],
  endPrice: 6002000000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0385", // <-- PT. CABI (27 DEBITUR) (Rumah, Mess dan Kantor)
  title: "SEGERA LELANG RUMAH, MESS DAN KANTOR LUAS",
  isHidden: true,
  type: "Rumah",
  location: "Jalan Alhidayah Gg. Lingkungan No. 77 RT 007 RW 002, Kel. Jatiranggon, Kec. Jatisampurna, Kota Bekasi",
  provinsi: "Jawa Barat",
  kota: "Bekasi",
  landArea: 890,
  buildingArea: 691,
  certificateType: "SHM",
  description:
  `- 3 menit dari Kantor Kelurahan Jatiranggon
- 4 menit dari Rumah Sakit Jatisampurna
- 6 menit dari SD Labschool Cibubur
- 9 menit dari Pasar Kranggan
- 20 menit dari Gerbang Tol Jati Karya`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=10D_UaRB6jMiKWeAKb9ZXznsYNLFvzb8R"),
    getDriveImageUrl("https://drive.google.com/open?id=16nApCw0mwXz-_izday2w2vXaFnwpNFQP"),
    getDriveImageUrl("https://drive.google.com/open?id=1OT01LBp8diSj9dKLukgelRIcRldZgMox"),
    getDriveImageUrl("https://drive.google.com/open?id=1HpT5tgTYCISETl0QwMhQELNxK9q8rdtt"),
    getDriveImageUrl("https://drive.google.com/open?id=1YtIejC7YOT0_m_-abd99ZIdRI_XbIFEn"),
    getDriveImageUrl("https://drive.google.com/open?id=1aTyaH0PNKDisfMPd7V6R_MpRkJ4ojZSS"),
    getDriveImageUrl("https://drive.google.com/open?id=109cxp2QGnjdcxgjUlUzD6FjrBncVTp9U"),
    getDriveImageUrl("https://drive.google.com/open?id=1QOANFZjmKpt5CJxdrvwTYmyPHuMERDzD"),
    getDriveImageUrl("https://drive.google.com/open?id=1SHhTlo9I7aPT6Vs1jO8w0hwimlmfYF_g"),
    getDriveImageUrl("https://drive.google.com/open?id=1kQghVXgMfH5LmBNH--Vhy3_uGPzdW6Rb"),
  ],
  endPrice: 3073190000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0384", // <-- PT. KUDA BAJA PERKASA (Tanah & Bangunan Rumah)
  title: "SEGERA LELANG TANAH & BANGUNAN RUMAH",
  isHidden: true,
  type: "Rumah",
  location: "Jl Lengkong Gudang Timur IV RT 004 RW 003, Kelurahan Lengkong Gudang Timur, Kecamatan Serpong, Kota Tangerang Selatan, Provinsi Banten",
  provinsi: "Banten",
  kota: "Tangerang Selatan",
  landArea: 956,
  buildingArea: 370,
  certificateType: "SHM",
  description:
  `- 3 menit dari Polsek Serpong
- 6 menit dari Pasar Modern BSD City
- 9 menit dari Gerbang Tol Serpong 6
- 10 menit dari TK, SD & SMP Al-Azhar
- 16 menit dari AEON Mall BSD City`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1NNDO5wsZQlqDPQA1H13p_tamQ4Fggc-6"),
    getDriveImageUrl("https://drive.google.com/open?id=10kviIirlqHQp09-U_XBy-FXTtFWp5x3G"),
    getDriveImageUrl("https://drive.google.com/open?id=12c067wxori2xXVDDWSDQByJo6MU7V1bE"),
    getDriveImageUrl("https://drive.google.com/open?id=1fNSvKfpVmNjVxfA0xsirZaRWJzxLpD8C"),
    getDriveImageUrl("https://drive.google.com/open?id=1v0CWeHIHB1APVsaIq9XZGTwc2ORCyu9k"),
    getDriveImageUrl("https://drive.google.com/open?id=14wYI_YnmMpa0AgizmnnxTu4jY6WgD86-"),
  ],
  endPrice: 2496000000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0383", // <-- PT. QANARBA HARIFUNI ENERGY (Hunian Minimalis Strategis)
  title: "AGUNAN LELANG HUNIAN MINIMALIS STRATEGIS",
  isHidden: true,
  type: "Rumah",
  location: "Jl. Masjid Al Ihsan No. 52 RT. 001 RW.004, Kel. Kramat Jati, Kec. Kramat Jati, Kota Jakarta Timur, Provinsi DKI Jakarta",
  provinsi: "DKI Jakarta",
  kota: "Jakarta Timur",
  landArea: 380,
  buildingArea: 395,
  certificateType: "SHM",
  description:
  `- 1 menit dari RS Restu Kasih
- 4 menit dari Pasar Kramat Jati
- 4 menit dari Lippo Plaza Kramat Jati
- 7 menit dari SMP Negeri 150 Jakarta
- 11 menit dari Stasiun LRT Cawang`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=19MaKjuNjDa8ro7duckJVAD004XWEj-Cw"),
    getDriveImageUrl("https://drive.google.com/open?id=19FEBe1oV10SwLF4NCUtw9bsZVLwVdVDl"),
    getDriveImageUrl("https://drive.google.com/open?id=1fmnAekH-V2pvgzbEC1rvE462l_7MhZy5"),
    getDriveImageUrl("https://drive.google.com/open?id=1RK9QRmnIBrjYhACdC9kBpSOsdeqCJWq3"),
    getDriveImageUrl("https://drive.google.com/open?id=1SV0_LB8lyczL9zSixmBnscEXSfkQWrfK"),
    getDriveImageUrl("https://drive.google.com/open?id=1k-6RQYuYEucZ-Qb5WMkFyUi4R-1k5d7X"),
    getDriveImageUrl("https://drive.google.com/open?id=1z6p1VaP_n5yLFVc0LKyR-Sj7-m7pIMPU"),
    getDriveImageUrl("https://drive.google.com/open?id=1ZIds2T7xCOZXYGUGXZsQlxpYlSfsSLRc"),
    getDriveImageUrl("https://drive.google.com/open?id=1y0BZj3J32S_df4HtN35cXVJygAofdip3"),
    getDriveImageUrl("https://drive.google.com/open?id=1l1BdPcQcNmjFyAJUNsfj3Xlwwk93R8tA"),
  ],
  endPrice: 1847000000,
    tanggalLelang: "2027-02-02",
    batasWaktuLelang: "-",
    jamLelang: "10:00 WIB",
},
{
  id: "RLI_ELP_0382", // <-- HARUMTONO
  title: "SEGERA LELANG HUNIAN MEWAH DI PUSAT KOTA",
  isHidden: true,
  type: "Rumah",
  location: "Perumahan Nusa Tamalanrea Indah blok DF No.19. Jl. Flamboyan Kel. Tamalanrea, Kec. Tamalanrea Kota Makassar Prov. Sulawesi Selatan",
  provinsi: "Sulawesi Selatan",
  kota: "Makassar",
  landArea: 286,
  buildingArea: 415,
  certificateType: "SHM",
  description:
  `- 10 menit dari SMAN 21 Makassar
- 10 menit dari Universitas Hasanuddin
- 25 menit dari Bandara SHIA
- 15 menit dari Nipah Mall Makassar
- 30 menit dari Pusat Kota Makassar`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1RKZFKbpBN0deFU8bKu8L_8i5QxP_vEKU"),
    getDriveImageUrl("https://drive.google.com/open?id=1AMhhCrHcS1okbeZlU0Sww1N4b7oJ2fiJ"),
    getDriveImageUrl("https://drive.google.com/open?id=1DyMyfhDTYCez9MLYNdDMl_Aqb3sgO3j3"),
    getDriveImageUrl("https://drive.google.com/open?id=17FsqbRsblSeeEL9YrLOURa8wTTxhXHjk"),
    getDriveImageUrl("https://drive.google.com/open?id=1P-A_rWJ9K5A07rk2POGKbIH6wm3wpXV1"),
    getDriveImageUrl("https://drive.google.com/open?id=1euH9xK77dTrDJ8vqtY9MkyVLnPtvtmOo"),
    getDriveImageUrl("https://drive.google.com/open?id=1c6YHTPUdvVKc1HRe5iX21osi36EDGZqS"),
    getDriveImageUrl("https://drive.google.com/open?id=1SXgLU0WnAxrHxrvnGtNVXb2r0Qg182O0"),
    getDriveImageUrl("https://drive.google.com/open?id=1ubcSWpYZ3tVPEgRkbqbmmKtxUNfcaHzJ"),
    getDriveImageUrl("https://drive.google.com/open?id=1Xx4hBJKlJF_ZsHyiGkU2iMhYubqlsL_W"),
  ],
  endPrice: 1692390441,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0381", // <-- PT. KUDA BAJA PERKASA (Tanah Kosong Kawasan Perumahan)
  title: "SEGERA LELANG TANAH KOSONG KAWASAN PERUMAHAN",
  isHidden: true,
  type: "Tanah",
  location: "Perumahan Grand Tantram Serpong, Kelurahan Lengkong Gudang Timur, Kecamatan Serpong, Kota Tangerang Selatan, Provinsi Banten",
  provinsi: "Banten",
  kota: "Tangerang Selatan",
  landArea: 427,
  buildingArea: 0,
  certificateType: "SHM",
  description:
  `- 3 menit dari Polsek Serpong
- 8 menit dari Pasar Modern BSD City
- 9 menit dari TK, SD & SMP Al-Azhar
- 11 menit dari Gerbang Tol Serpong 6
- 15 menit dari AEON Mall BSD City`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1u5S_T55J1OZ_RNcHltDeKeP_uxTdwzME"),
    getDriveImageUrl("https://drive.google.com/open?id=1q6JdmKn6Ls7gMyb8LPyUPkYPiKcOYoGv"),
    getDriveImageUrl("https://drive.google.com/open?id=1rD0MjNBD3LdvZ1DCUtJ_yUXKJZi_HAtN"),
    getDriveImageUrl("https://drive.google.com/open?id=1mcuO9qzUwtn5RQAkkNP2AdhnQYyEKq3K"),
    getDriveImageUrl("https://drive.google.com/open?id=1ehTVPDAh2ZoL7u063A3-Vy1sn_UByJh3"),
  ],
  endPrice: 1601413000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0380", // <-- BENY (Hunian Modern Pusat Kota)
  title: "AGUNAN LELANG HUNIAN MODERN PUSAT KOTA",
  isHidden: true,
  type: "Rumah",
  location: "Perum Bumi Asri, Jalan Angsana V Blok H No. 123, Kel. Kedamaian, Kec. Kedamaian (dh. Tanjung Karang Timur), Kota Bandar Lampung",
  provinsi: "Lampung",
  kota: "Bandar Lampung",
  landArea: 303,
  buildingArea: 250,
  certificateType: "SHM",
  description:
  `- 5 menit dari Kantor Kec. Kedamaian
- 7 menit dari Wellrise School
- 9 menit dari RS Graha Husada
- 11 menit dari Stadion Pahoman
- 15 menit dari Mall Kartini`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=15yjYt5BI9BZIcjhT0yBDUs6a87UC1z7c"),
    getDriveImageUrl("https://drive.google.com/open?id=1a-PJnarvMXYAgyhru62-qXfJ4scx5bI4"),
    getDriveImageUrl("https://drive.google.com/open?id=1aJVpnifwsXzosvbXj58lGXT-KycqgS6l"),
    getDriveImageUrl("https://drive.google.com/open?id=1SESbkLQtTwpKjt5QknHztWSqF383RvSu"),
    getDriveImageUrl("https://drive.google.com/open?id=13nw8IJAtIT-zfGPtYHcJfAz0W8-c-Z-a"),
  ],
  endPrice: 1533000000,
    tanggalLelang: "2027-01-20",
    batasWaktuLelang: "-",
    jamLelang: "10:00 WIB",
},
{
  id: "RLI_ELP_0379", // <-- FIRLY DWI HANDIKA
  title: "AGUNAN LELANG RUMAH CLUSTER",
  isHidden: true,
  type: "Rumah",
  location: "Perumahan Aryana Karawaci Cluster Flora Aryana Blok E2 No. 31, Kel. Sukabakti, Kec. Curug, Kab. Tangerang",
  provinsi: "Banten",
  kota: "Tangerang",
  landArea: 72,
  buildingArea: 67,
  certificateType: "SHM",
  description:
  `- 5 menit dari SMPN 5 Curug
- 8 menit dari Pasar Modern Paramount Petals
- 8 menit dari Rumah Sakit Keluarga Kita
- 19 menit dari Gerbang Tol Bitung 1
- 25 menit dari Mal Ciputra Tangerang`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=16CgBN4sw8uBNYtFagYnuMA6lzzLNyCa5"),
    getDriveImageUrl("https://drive.google.com/open?id=1qcfWLoszf-RbWCE39gUTzNjGRboRgV0X"),
    getDriveImageUrl("https://drive.google.com/open?id=1NtV4vKbaXSj-BHDYY8CC35dfvMSofZM8"),
  ],
  endPrice: 837020000,
    tanggalLelang: "2027-02-03",
    batasWaktuLelang: "-",
    jamLelang: "09:10 WIB",
},
{
  id: "RLI_ELP_0378", // <-- RIZKI AJI NUGROHO
  title: "AGUNAN LELANG RUMAH DUA LANTAI",
  isHidden: true,
  type: "Rumah",
  location: "Perumahan Emerald Residence Blok O No. 15, Kelurahan Kosambi, Kecamatan Sukadiri, Kabupaten Tangerang, Provinsi Banten",
  provinsi: "Banten",
  kota: "Tangerang",
  landArea: 72,
  buildingArea: 60,
  certificateType: "SHM",
  description:
  `- 7 menit dari Puskesmas Sepatan
- 8 menit dari Man 3 Tangerang (Kampus 2)
- 9 menit dari Pasar Sepatan
- 13 menit dari Padi Waterpark
- 16 menit dari SMPN 1 Sepatan Timur`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1rQwD3L7Os2KQGkBhW-pK2KFSUjgNETrw"),
    getDriveImageUrl("https://drive.google.com/open?id=1G0ma0XLh1SWdik5irF-ew4BdAI3CeVv_"),
    getDriveImageUrl("https://drive.google.com/open?id=1Gh3X55ptFfvHBxKxu3XwGseaNbTqU7u-"),
  ],
  endPrice: 702600000,
    tanggalLelang: "2026-12-29",
    batasWaktuLelang: "-",
    jamLelang: "10:30 WIB",
},
{
  id: "RLI_ELP_0377", // <-- PT. KUDA BAJA PERKASA (Bangunan Progress)
  title: "SEGERA LELANG BANGUNAN PROGRESS",
  isHidden: true,
  type: "Rumah",
  location: "Perumahan Grand Tantram Serpong, Kelurahan Lengkong Gudang Timur, Kecamatan Serpong, Kota Tangerang Selatan, Provinsi Banten",
  provinsi: "Banten",
  kota: "Tangerang Selatan",
  landArea: 143,
  buildingArea: 0,
  certificateType: "SHM",
  description:
  `- 3 menit dari Polsek Serpong
- 8 menit dari Pasar Modern BSD City
- 9 menit dari TK, SD & SMP Al-Azhar
- 11 menit dari Gerbang Tol Serpong 6
- 15 menit dari AEON Mall BSD City`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1lE3MnBtUZ5FOEgd3l3BOEisSuxlKJQMh"),
    getDriveImageUrl("https://drive.google.com/open?id=16xeK2Zdh58bbhGw2UBvvAkTc843p25pW"),
    getDriveImageUrl("https://drive.google.com/open?id=13yM37hIoQM9PS1iNJYGLR2tL2ERmbdAk"),
    getDriveImageUrl("https://drive.google.com/open?id=1jdjxORI_qInt0EFLQuT5Oc6ib4XdU1fn"),
    getDriveImageUrl("https://drive.google.com/open?id=1PhWZ6-_ONrQtyEfnX8JLYjCgylKpGy4p"),
  ],
  endPrice: 626500000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0376", // <-- PT. KUDA BAJA PERKASA (Hunian di Pusat Kota)
  title: "SEGERA LELANG HUNIAN DI PUSAT KOTA",
  isHidden: true,
  type: "Rumah",
  location: "Perumahan Grand Tantram Serpong, Kelurahan Lengkong Gudang Timur, Kecamatan Serpong Kota Tangerang Selatan, Provinsi Banten",
  provinsi: "Banten",
  kota: "Tangerang Selatan",
  landArea: 92,
  buildingArea: 88,
  certificateType: "SHM",
  description:
  `- 3 menit dari Polsek Serpong
- 7 menit dari Pasar Modern BSD City
- 9 menit dari TK, SD & SMP Al-Azhar
- 11 menit dari Gerbang Tol Serpong 6
- 14 menit dari AEON Mall BSD City`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1OXNUqHxgrlOXsP3iK0ykx_bt4gezyfiA"),
    getDriveImageUrl("https://drive.google.com/open?id=1X8JHhrs98NBQokKKpTUBCfYcWoQ4btle"),
    getDriveImageUrl("https://drive.google.com/open?id=1x1TDkDwCL-990G4MAY0vrdbh0jjJDyGh"),
    getDriveImageUrl("https://drive.google.com/open?id=1PYNsG7abRggx3tH9vh9jS3y_rswENt-p"),
  ],
  endPrice: 595600000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0375", // <-- PT. QANARBA HARIFUNI ENERGY (Hunian Nyaman)
  title: "AGUNAN LELANG HUNIAN NYAMAN",
  isHidden: true,
  type: "Rumah",
  location: "Perumahan Galaxy Kav. AE No.69 Jl. Pulo Sirih Timur Raya, Kel. Pekayon Jaya, Kec. Bekasi Selatan, Kota Bekasi",
  provinsi: "Jawa Barat",
  kota: "Bekasi",
  landArea: 110,
  buildingArea: 76,
  certificateType: "SHM",
  description:
  `- 4 menit dari RS Hermina Galaxy
- 6 menit dari Grand Galaxy Park
- 12 menit dari Sekolah Victory Plus Bekasi
- 17 menit dari SMKN 9 Kota Bekasi
- 21 menit dari Pintu Tol Jatiasih 1`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1NMjL2W5tQLjtTCgzH5choM3ZcitDuh4O"),
    getDriveImageUrl("https://drive.google.com/open?id=1h0nA2I5tiYm9BEAJZzZHVeXNmqiOwCES"),
    getDriveImageUrl("https://drive.google.com/open?id=120xN5u1MyTtopqc6LVP3_3obskH2Jmd1"),
    getDriveImageUrl("https://drive.google.com/open?id=1YzC8OfrlB2ayNQADIxa0tqIPKAzujUaB"),
  ],
  endPrice: 560000000,
    tanggalLelang: "2027-02-02",
    batasWaktuLelang: "-",
    jamLelang: "10:00 WIB",
},
{
  id: "RLI_ELP_0374", // <-- BENY (Rumah Tinggal Asri)
  title: "SEGERA LELANG RUMAH TINGGAL ASRI",
  isHidden: true,
  type: "Rumah",
  location: "Perum Bumi Asri, Jalan Palm VI Blok G No. 86A, Kel. Kedamaian, Kec. Kedamaian (dh. Tanjung Karang Timur), Kota Bandar Lampung",
  provinsi: "Lampung",
  kota: "Bandar Lampung",
  landArea: 145,
  buildingArea: 250,
  certificateType: "SHM",
  description:
  `- 6 menit dari Kantor Kec. Kedamaian
- 6 menit dari Wellrise School
- 9 menit dari RS Graha Husada
- 11 menit dari Stadion Pahoman
- 15 menit dari Mall Kartini`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1CrSNLKkqKE1Eds05OoyVoqP-_zk5TtOP"),
    getDriveImageUrl("https://drive.google.com/open?id=1k6Z4WHAzFF2zkbveKW_tUMNvpgQ7mY2T"),
    getDriveImageUrl("https://drive.google.com/open?id=15lHyM1wie74BuzH-SYBrdow8foAFQ-_k"),
  ],
  endPrice: 525000000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0373", // <-- PT. KUDA BAJA PERKASA (Hunian 1 Lantai)
  title: "SEGERA LELANG HUNIAN 1 LANTAI",
  isHidden: true,
  type: "Rumah",
  location: "Perumahan Grand Tantram Serpong, Kelurahan Lengkong Gudang Timur, Kecamatan Serpong Kota Tangerang Selatan, Provinsi Banten",
  provinsi: "Banten",
  kota: "Tangerang Selatan",
  landArea: 74,
  buildingArea: 36,
  certificateType: "SHM",
  description:
  `- 3 menit dari Polsek Serpong
- 7 menit dari Pasar Modern BSD City
- 9 menit dari TK, SD & SMP Al-Azhar
- 11 menit dari Gerbang Tol Serpong 6
- 14 menit dari AEON Mall BSD City`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1sNL-1-NpYLluUmsG_AgY7-OTWjceIGwm"),
    getDriveImageUrl("https://drive.google.com/open?id=1xIcUoO5dYbxKlmyH3Mfq2BXPAWVcf8n3"),
    getDriveImageUrl("https://drive.google.com/open?id=11hlVo4taAPkwlKTUFhvOF3YeZtXd_PXj"),
    getDriveImageUrl("https://drive.google.com/open?id=1zJFGm0EtfRHmrpepsnzI3SfKPeKzTExT"),
    getDriveImageUrl("https://drive.google.com/open?id=1TVJVx_DXs-pecXt0Ur21Zmpd8nr9anoN"),
  ],
  endPrice: 420500000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0372", // <-- PT. KUDA BAJA PERKASA (Bangunan Rumah Tinggal)
  title: "SEGERA LELANG BANGUNAN RUMAH TINGGAL",
  isHidden: true,
  type: "Rumah",
  location: "Perumahan Grand Tantram Serpong, Kelurahan Lengkong Gudang Timur, Kecamatan Serpong, Kota Tangerang Selatan, Provinsi Banten",
  provinsi: "Banten",
  kota: "Tangerang Selatan",
  landArea: 61,
  buildingArea: 64,
  certificateType: "SHM",
  description:
  `- 3 menit dari Polsek Serpong
- 8 menit dari Pasar Modern BSD City
- 9 menit dari TK, SD & SMP Al-Azhar
- 11 menit dari Gerbang Tol Serpong 6
- 15 menit dari AEON Mall BSD City`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1fy8hjNkFAZn5fYYJkXhy7L89YioGut_z"),
    getDriveImageUrl("https://drive.google.com/open?id=13LXUp-oQBdAaT35Db4r3QWyhy_N32eV1"),
    getDriveImageUrl("https://drive.google.com/open?id=1id4Klp0XzvINhYv5Cg-G-GDBsrTF8Zgs"),
    getDriveImageUrl("https://drive.google.com/open?id=18qyBwjTWUNC7xe-nAs-oNR3IbECiEZJF"),
    getDriveImageUrl("https://drive.google.com/open?id=1siueFyLTpLfDFuXry9wOLyZAAXy-FP6f"),
    getDriveImageUrl("https://drive.google.com/open?id=1RyJJ5YdWBengLpmllYGFxAs_MckwyT2_"),
  ],
  endPrice: 355718000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0371", // <-- KUSNAEFI
  title: "AGUNAN LELANG RUMAH MURAH",
  isHidden: true,
  type: "Rumah",
  location: "Perumahan Panorama Bali Residence Blok F-13 No. 42, Desa Putat Nutug, Kec. Ciseeng, Kab. Bogor",
  provinsi: "Jawa Barat",
  kota: "Bogor",
  landArea: 59,
  buildingArea: 40,
  certificateType: "SHM",
  description:
  `- 4 menit dari SMAN 1 Ciseeng
- 9 menit dari Puskesmas Ciseeng
- 11 menit dari Pasar Nyungcung
- 11 menit dari Batoo Farm Adventure
- 23 menit dari Terminal Parung`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1wXBUvBYABu0_aWUtFj3Oq2ttDwAVvLsh"),
    getDriveImageUrl("https://drive.google.com/open?id=1_CWAT-Hz5-Ljsuec6VqyN9PonOPS4fLs"),
    getDriveImageUrl("https://drive.google.com/open?id=1zJWI6DlXpeJC_XOhM69-JHsYzVPmRyL9"),
    getDriveImageUrl("https://drive.google.com/open?id=1cqmANlGb75XyzGEFV81OE47UOpbKsHlS"),
  ],
  endPrice: 298522000,
    tanggalLelang: "2027-02-01",
    batasWaktuLelang: "-",
    jamLelang: "09:00 WIB",
},
{
  id: "RLI_ELP_0370", // <-- PT. KUDA BAJA PERKASA (Tanah Kavling)
  title: "SEGERA LELANG TANAH KAVLING",
  isHidden: true,
  type: "Tanah",
  location: "Perumahan Grand Tantram Serpong, Kelurahan Lengkong Gudang Timur, Kecamatan Serpong, Kota Tangerang Selatan, Provinsi Banten",
  provinsi: "Banten",
  kota: "Tangerang Selatan",
  landArea: 74,
  buildingArea: 0,
  certificateType: "SHM",
  description:
  `- 3 menit dari Polsek Serpong
- 8 menit dari Pasar Modern BSD City
- 9 menit dari TK, SD & SMP Al-Azhar
- 11 menit dari Gerbang Tol Serpong 6
- 15 menit dari AEON Mall BSD City`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1vxanAx9reSwgH8_vabUf2szai25jto_c"),
    getDriveImageUrl("https://drive.google.com/open?id=1bP39pqSmcJFEjzwhm7vEkKPx85hyms8M"),
    getDriveImageUrl("https://drive.google.com/open?id=1Nuwoaap-pKYjR-YcWjDop2oKN29vVllj"),
    getDriveImageUrl("https://drive.google.com/open?id=1VXlqWwmiOyuW4t3LzXDMZOat4dVG_d1Y"),
  ],
  endPrice: 277145000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0369", // <-- MAYLA PRASETYA SARI
  title: "AGUNAN LELANG RUMAH TINGGAL",
  isHidden: true,
  type: "Rumah",
  location: "Komplek Griya Lestari Permai, Blok D2 No. 02A, Desa Sindang Panon, Kecamatan Sindang Jaya (d/h Pasar Kemis), Kabupaten Tangerang, Banten",
  provinsi: "Banten",
  kota: "Tangerang",
  landArea: 60,
  buildingArea: 46.25,
  certificateType: "SHM",
  description:
  `- 4 menit dari Pasar Modern Pasar Kemis
- 6 menit dari Polsek Pasar Kemis
- 6 menit dari Stadion GMK
- 7 menit dari SDN Sindang Panon II
- 9 menit dari SMPN 13 Kab. Tangerang`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=15ShjCypx3H_Uk_qcg6KNMYrzF9_OoRPl"),
    getDriveImageUrl("https://drive.google.com/open?id=1_0aVCVXD3eOQ6dybEGdgQMx4B5Tb_ZdS"),
    getDriveImageUrl("https://drive.google.com/open?id=1FvtpltkiYYx2ab_msorJwZT5Or6qhsB-"),
  ],
  endPrice: 276310000,
    tanggalLelang: "2026-12-29",
    batasWaktuLelang: "-",
    jamLelang: "10:15 WIB",
},
  {
  id: "RLI_ELP_0368", // <-- PT. BINA USAHA TEKNIK
  title: "AGUNAN LELANG RUMAH, KANTOR, DAN MESS",
  isHidden: true,
  type: "Rumah",
  location: "Jl. Tamelang Barat, Blok A5 No. 72, Desa Margasari, Kecamatan Karawang Timur, Kab. Karawang, Provinsi Jawa Barat",
  provinsi: "Jawa Barat",
  kota: "Karawang",
  landArea: 5694,
  buildingArea: 860,
  certificateType: "SHM",
  description:
  `- 8 menit dari Summarecon Mall Karawang
- 8 menit dari Polresta Karawang
- 9 menit dari Terminal Klari - Karawang Timur
- 13 menit dari Gerbang Tol Karawang Timur 1
- 12 menit dari RS Hermina Karawang`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1sE4x1FRnQDSinG8VuXn3QEEIi_XNA650"),
    getDriveImageUrl("https://drive.google.com/open?id=1o3CFAywSXsbDD2R1bKIhrTYkJp2k2Leg"),
    getDriveImageUrl("https://drive.google.com/open?id=1OtdlyupVcxrwBS_1CpA2mVA1eP-mh7Ti"),
    getDriveImageUrl("https://drive.google.com/open?id=1dfzFyJfubqB384l37rr40EWuRkbMmM7K"),
    getDriveImageUrl("https://drive.google.com/open?id=1JYSyeC1spsw8-aEgZZ8sc21y6QXjnrK_"),
    getDriveImageUrl("https://drive.google.com/open?id=1-JdAucrkc64siQEn1cQAsmz3JcR0t8sh"),
    getDriveImageUrl("https://drive.google.com/open?id=1AcodBHVosg2-Tyw0HL7USzgIGeSGzO20"),
    getDriveImageUrl("https://drive.google.com/open?id=19lNMqIC-jiHfR94VgYLTXF9zVwPshrq8"),
    getDriveImageUrl("https://drive.google.com/open?id=1RRfyFiAzL2EnQ1fveTMxx09VPhFU7Nsh"),
    getDriveImageUrl("https://drive.google.com/open?id=1SwKlmqxG6aPBozg0923fkURjuJlY-Otm"),
  ],
  endPrice: 9842000000,
    tanggalLelang: "2026-12-16",
    batasWaktuLelang: "-",
    jamLelang: "10:30 WIB",
},
{
  id: "RLI_ELP_0366", // <-- PT. SINERGI CIPTA KARYA
  title: "SEGERA LELANG TANAH KOSONG STRATEGIS",
  isHidden: true,
  type: "Tanah",
  location: "Jalan Ternate, Kelurahan Gunungsimping, Kecamatan Cilacap Tengah, Kabupaten Cilacap, Provinsi Jawa Tengah",
  provinsi: "Jawa Tengah",
  kota: "Cilacap",
  landArea: 4305,
  buildingArea: 0,
  certificateType: "SHM",
  description:
  `- 1 menit dari Terminal Cilacap
- 4 menit dari RSUD Cilacap
- 5 menit dari Stadium Wijaya Kusuma
- 6 menit dari Komplek Perumahan Pertamina Katilayu
- 7 menit dari Alun-alun Kota Cilacap`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1MMC0bQyDARhfBdxCVWiFce1deYAl_hOr"),
    getDriveImageUrl("https://drive.google.com/open?id=1JvkizMXwgHJhq5U256uIg9AZrPC4xiWy"),
    getDriveImageUrl("https://drive.google.com/open?id=1N85Bs7hyaNi_jj8AAZ7_DiDvAOr8cnXM"),
  ],
  endPrice: 4927000000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0365", // <-- AKSAN JUNIARKA
  title: "AGUNAN LELANG HUNIAN STRATEGIS & AKSESIBEL",
  isHidden: true,
  type: "Rumah",
  location: "Jalan Raya Parung Lebak Wangi No. 461, RT 003 RW 002 Desa Parung, Kecamatan Parung, Kabupaten Bogor, Provinsi Jawa Barat",
  provinsi: "Jawa Barat",
  kota: "Bogor",
  landArea: 750,
  buildingArea: 300,
  certificateType: "SHM",
  description:
  `- 8 menit dari RS Citra Arafiq Sawangan
- 9 menit dari Al Wafi International Islamic Boarding School (Kampus B)
- 12 menit dari The Park Sawangan
- 20 menit dari Haruma Bay Waterpark
- 20 menit dari Gerbang Tol Pamulang`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1bcMLg3U81-W6NOV_ubmC-Keb0p7HOgQs"),
    getDriveImageUrl("https://drive.google.com/open?id=1NTpzJpYZmue6xmpBwoBkFirQmUpKfKFi"),
    getDriveImageUrl("https://drive.google.com/open?id=1s2QLzfHy8qIZh5K1vLVxrG1dNQ80tmV8"),
    getDriveImageUrl("https://drive.google.com/open?id=118QQLU_jZCae77oCt_dGlfH7gxQG_S_H"),
  ],
  endPrice: 4850000000,
    tanggalLelang: "2026-12-16",
    batasWaktuLelang: "-",
    jamLelang: "14:00 WIB",
},
{
  id: "RLI_ELP_0364", // <-- PT. DUTA ASTAKONA GIRINDA
  title: "SEGERA LELANG HUNIAN MODERN",
  isHidden: true,
  type: "Rumah",
  location: "Perumahan Villa Cinere Mas, Jalan Jupiter 3 C No. 16, Kelurahan Pisangan, Kecamatan Ciputat Timur, Kota Tangerang Selatan, Provinsi Banten",
  provinsi: "Banten",
  kota: "Tangerang Selatan",
  landArea: 594,
  buildingArea: 487,
  certificateType: "SHM",
  description:
  `- 7 menit dari SMP-SMA Labschool Cirendeu UNJ
- 8 menit dari RS Puri Cinere (Gedung A)
- 8 menit dari Cinere Mall
- 11 menit dari UPN Veteran Jakarta
- 21 menit dari Gerbang Tol Pamulang`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=16Y5PJgf22y2jAyiNZl1oT35_VDMT_ldL"),
    getDriveImageUrl("https://drive.google.com/open?id=1SB6A7iwRi3_wIR4GZXGAA9u0V6WuCxv9"),
    getDriveImageUrl("https://drive.google.com/open?id=1equZQoG3SGQgMoRnKWi_D3aEIrWF3-gG"),
    getDriveImageUrl("https://drive.google.com/open?id=1FaagWRfqO8MqacaX7KMB1lgRiQDVqmYS"),
  ],
  endPrice: 3950000000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0363", // <-- PT. GAPURA CITRA INTERNUSA
  title: "SEGERA LELANG HUNIAN NUANSA KLASIK",
  isHidden: true,
  type: "Rumah",
  location: "Jl. Sari Endah Baru I No. 6, RT 004 RW 006, Kelurahan Sukarasa, Kecamatan Sukasari, Kota Bandung, Provinsi Jawa Barat",
  provinsi: "Jawa Barat",
  kota: "Bandung",
  landArea: 775,
  buildingArea: 357,
  certificateType: "SHM",
  description:
  `- 4 menit dari Puskesmas Sarijadi
- 10 menit dari Paris Van Java Mall
- 11 menit dari Gerbang Tol Pasteur 2
- 16 menit dari Institut Teknologi Bandung (ITB)
- 17 menit dari Kartika Sari Cimahi`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1jRBNyMLkWZAaArzzePsR8pd2GzJdZ7i3"),
    getDriveImageUrl("https://drive.google.com/open?id=1MP1tXEoCBRlU4oq5unXmIIsjKxs9HF3o"),
    getDriveImageUrl("https://drive.google.com/open?id=13-fRBOoAqTce09T1PHVceeBsoIC3AKVw"),
    getDriveImageUrl("https://drive.google.com/open?id=1cFDQ1yHZxi1M1dUMTtJ23dNgyiRKX3mP"),
    getDriveImageUrl("https://drive.google.com/open?id=111mafpL8cpCsguAfy_9TWz8aNOvSxql-"),
    getDriveImageUrl("https://drive.google.com/open?id=1uPEMMDxE0i94fqRx1bf0hGCX1G565qDa"),
    getDriveImageUrl("https://drive.google.com/open?id=1WeK3fakgRId7NSx8XHyMgQXb_akrdBSs"),
  ],
  endPrice: 3850000000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0361", // <-- MUHAMAD NASRUL
  title: "SEGERA LELANG HUNIAN NYAMAN DI PERUMAHAN STRATEGIS",
  isHidden: true,
  type: "Rumah",
  location: "Bukit Cimanggu Vila City Cluster Lanos Blok FF 8 No. 5, Kel. Sukadamai, Kec. Tanah Sareal, Kota Bogor, Provinsi Jawa Barat",
  provinsi: "Jawa Barat",
  kota: "Bogor",
  landArea: 228,
  buildingArea: 83,
  certificateType: "SHM",
  description:
  `- 7 menit dari Marcopolo Water Adventure
- 10 menit dari SMAN 2 Bogor
- 15 menit dari Bogor Great Mall
- 18 menit dari RS Hermina
- 26 menit dari Gerbang Tol Bogor 1`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1ghadNPLqR57RnsNgsaL882rbVMQsUrZa"),
    getDriveImageUrl("https://drive.google.com/open?id=1-_BGJTcKodKnmxT5HGnDsJIGFblR5axg"),
    getDriveImageUrl("https://drive.google.com/open?id=1ZYJL2JHpgghZ3NJGYnHevjDNGLrNITWc"),
  ],
  endPrice: 2471429000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0360", // <-- IVANA
  title: "SEGERA LELANG HUNIAN STRATEGIS",
  isHidden: true,
  type: "Rumah",
  location: "Jalan Manyar Kerta Adi VIII, Blok W No. 224, Kelurahan Gebang Putih, Kecamatan Sukolilo, Kota Surabaya, Provinsi Jawa Timur",
  provinsi: "Jawa Timur",
  kota: "Surabaya",
  landArea: 240,
  buildingArea: 146,
  certificateType: "SHM",
  description:
  `- 4 menit dari Esa Sampoerna Center
- 7 menit dari Galaxy Mall
- 8 menit dari Institut Teknologi Sepuluh November
- 12 menit dari Wonderhands Montessori School
- 13 menit dari RS Siloam`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1_qP-ekaL6O7cwCFzopcUZ73mQxERYeuv"),
    getDriveImageUrl("https://drive.google.com/open?id=1UsS8YJAisH52IyOdO_58kJFWAqO-KwmM"),
    getDriveImageUrl("https://drive.google.com/open?id=1jpSjPntUSSiiDUzvvE_CmImZiFlz_nur"),
    getDriveImageUrl("https://drive.google.com/open?id=1YKn4-trFvhnTe3EwZ_13DHWoCgQb-Mk4"),
  ],
  endPrice: 2430000000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0359", // <-- BUDY IRAWAN
  title: "SEGERA LELANG RUMAH KOST 12 PINTU",
  isHidden: true,
  type: "Rumah",
  location: "Jl. Bouraq Kav III (Mushola Al-Fatah) No. 12, RT.002 RW.001, Kelurahan Batusari Kecamatan Batu Ceper, Kota Tangerang, Provinsi Banten",
  provinsi: "Banten",
  kota: "Tangerang",
  landArea: 198,
  buildingArea: 324,
  certificateType: "SHM",
  description:
  `- 5 menit dari Puskesmas Tanah Tinggi
- 5 menit dari Lapangan Ahmad Yani
- 5 menit dari Sekolah Tinggi Meteorologi (STMKG)
- 6 menit dari Stasiun Tanah Tinggi
- 7 menit dari Mall Balekota Tangerang`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1glWMsJfLsJBvnWfNoSfIbCIKivvfBCRi"),
    getDriveImageUrl("https://drive.google.com/open?id=1e7MlaPYYtpnzjd52wqOx8KShRyNT4g3O"),
    getDriveImageUrl("https://drive.google.com/open?id=1uNRJpgMCbMpHYkyq3Z6n5zWtTyIGzXJ6"),
    getDriveImageUrl("https://drive.google.com/open?id=1C2_liMjz6AB4rOh6OnX103AkMcUxGJow"),
    getDriveImageUrl("https://drive.google.com/open?id=1FEo1gxWw2f4sZyn8OPZf_rqeHllddZVm"),
    getDriveImageUrl("https://drive.google.com/open?id=1jEnAu6ivV9j5DMuPfQAOzg4Fp4KpBd5I"),
    getDriveImageUrl("https://drive.google.com/open?id=1s7210twc-LrrEXNd9aBVAtwRvRS_xqin"),
    getDriveImageUrl("https://drive.google.com/open?id=1elWrr50QZQFDV_kGGUveyZT25ToWL2lh"),
    getDriveImageUrl("https://drive.google.com/open?id=1hxkdg6bL7-hk1VLpGw4P5sa1IIi8AZaz"),
    getDriveImageUrl("https://drive.google.com/open?id=1uR2w00sm_o3K0bqkfqJ_IlCfM4xaLNPG"),
  ],
  endPrice: 1448640000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0358", // <-- LULUK CHOIRUL ANNA
  title: "AGUNAN LELANG RUMAH TINGGAL",
  isHidden: true,
  type: "Rumah",
  location: "Jalan Jampirogo III, Desa Jampirogo, Kec. Sooko, Kab. Mojokerto, Provinsi Jawa Timur",
  provinsi: "Jawa Timur",
  kota: "Mojokerto",
  landArea: 490,
  buildingArea: 229.5,
  certificateType: "SHM",
  description:
  `- 2 menit dari Waterland Park
- 4 menit dari RS Dian Husada Mojokerto
- 5 menit dari Aston Mojokerto Hotel
- 6 menit dari SIT Permata Mulia
- 12 menit dari Sunrise Mall`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1N3N8Styvg1fNHHcANgvdbBHFTp7F8v8E"),
    getDriveImageUrl("https://drive.google.com/open?id=1mK3bkeQOCGPS7IVX_57btKcMJCOGP--9"),
    getDriveImageUrl("https://drive.google.com/open?id=1cOhpXZ1U8S4Pw_XetuRxI6sDWHMwWgXe"),
    getDriveImageUrl("https://drive.google.com/open?id=1KqnwOAIWgVaAD6KxklT7BH8XuLShLniu"),
    getDriveImageUrl("https://drive.google.com/open?id=1QhTvIB1KaB6BqA6QsY0OSVU4UEMDhKon"),
    getDriveImageUrl("https://drive.google.com/open?id=1rN2pH0wIRRCqyrKFGRh0OLlvDhlKKdrq"),
  ],
  endPrice: 1365200000,
    tanggalLelang: "2027-01-13",
    batasWaktuLelang: "-",
    jamLelang: "10:15 WIB",
},
{
  id: "RLI_ELP_0357", // <-- FADJAR KURNIAWAN
  title: "AGUNAN LELANG RUMAH MODERN DI PUSAT KOTA",
  isHidden: true,
  type: "Rumah",
  location: "Perumahan Taman Cibalagung Blok F No. 6, Kel. Pasir Jaya, Kec. Bogor Barat, Kota Bogor, Provinsi Jawa Barat",
  provinsi: "Jawa Barat",
  kota: "Bogor",
  landArea: 150,
  buildingArea: 134,
  certificateType: "SHM",
  description:
  `- 12 menit dari Ramayana Mall BTM
- 13 menit dari SMAN 1 Bogor
- 13 menit dari Pasar Merdeka Kota Bogor
- 14 menit dari RS Bhayangkara Bogor
- 14 menit dari Stasiun Besar Bogor`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1A1hgMmPNiVEkw-7MyZE59ZsCA88kAFK0"),
    getDriveImageUrl("https://drive.google.com/open?id=11Cw7dlH9bxgef-9GDyHMjLsf3I4EkxW-"),
    getDriveImageUrl("https://drive.google.com/open?id=1i5LtQpg2w16TYIcB6pMxQK_TIuKn3U-K"),
    getDriveImageUrl("https://drive.google.com/open?id=1rGnLJ4NSTa0DZeVk5luc3tyDjCngWv5u"),
  ],
  endPrice: 1143544000,
    tanggalLelang: "2026-02-16",
    batasWaktuLelang: "-",
    jamLelang: "09:10 WIB",
},
{
  id: "RLI_ELP_0356", // <-- HABIB NASIRUDIN (Rumah Dua Lantai)
  title: "SEGERA LELANG RUMAH DUA LANTAI",
  isHidden: true,
  type: "Rumah",
  location: "Perumahan Taman Edelweys Blok C No. 15 Desa Kwaron, Kecamatan Diwek Kabupaten Jombang, Provinsi Jawa Timur",
  provinsi: "Jawa Timur",
  kota: "Jombang",
  landArea: 156,
  buildingArea: 226,
  certificateType: "SHM",
  description:
  `- 4 menit dari Pondok Pesantren Hudaya
- 4 menit dari Pasar Cukir Jombang
- 7 menit dari RSNU Jombang
- 13 menit dari Alun-alun Jombang
- 19 menit dari Gerbang Tol Bandar`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1Y299Zi2Qz5EvoxN_xqXpmqmKJTH9uXuC"),
    getDriveImageUrl("https://drive.google.com/open?id=1HK4H5dwLZcs_JivoiUkSQe1enkftCe11"),
    getDriveImageUrl("https://drive.google.com/open?id=1818jJmb0QVP5lC6AOlm19RVBsLHEzk5p"),
    getDriveImageUrl("https://drive.google.com/open?id=1ANhRJsJ4-thnNhsQoJCZb8MOGjnqyhSk"),
  ],
  endPrice: 1095000000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0355", // <-- PT. SAMBA ARNAVAT
  title: "AGUNAN LELANG HUNIAN CLUSTER",
  isHidden: true,
  type: "Rumah",
  location: "Town House South Terrace Blok C, Jl. Sapardan Kelurahan Pisangan, Kecamatan Ciputat Timur, Kota Tangerang Selatan, Provinsi Banten",
  provinsi: "Banten",
  kota: "Tangerang Selatan",
  landArea: 70,
  buildingArea: 83,
  certificateType: "SHGB",
  description:
  `- 9 menit dari SMA Nusantara Plus
- 10 menit dari RS Syarif Hidayatullah
- 11 menit dari Cinere Mall
- 13 menit dari Stasiun MRT Lebak Bulus
- 20 menit dari Gerbang Tol Brigif 1`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1Jc-sMvpsD2Ojhiz9YqOuK_2ter6wJKPd"),
    getDriveImageUrl("https://drive.google.com/open?id=1U50R6evjG0FAKaOn_Oezv4RFlO3VWRY7"),
    getDriveImageUrl("https://drive.google.com/open?id=1-k5Es8Uo42OWNNrhCkEMLetMSfR5aV8b"),
  ],
  endPrice: 825000000,
    tanggalLelang: "2027-01-14",
    batasWaktuLelang: "-",
    jamLelang: "10:00 WIB",
},

{
  id: "RLI_ELP_0353", // <-- MOCHAMAD YUSUF
  title: "AGUNAN LELANG RUMAH TINGGAL 1 LANTAI",
  isHidden: true,
  type: "Rumah",
  location: "Perumahan Sawangan Village, Cluster Citronella Blok B-5 No. 3, Kel. Bedahan, Kec. Sawangan, Kota Depok, Provinsi Jawa Barat",
  provinsi: "Jawa Barat",
  kota: "Depok",
  landArea: 90,
  buildingArea: 50,
  certificateType: "SHM",
  description:
  `- 7 menit dari SMAN 5 Depok
- 9 menit dari RSUD Kota Depok
- 10 menit dari Pasar Rebo Bedahan
- 17 menit dari The Park Mall depok
- 20 menit dari Pintu Masuk Sawangan (Tol Depok-Antasari)`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1CmtB1T4izM5HLu5_YqmB8iS0d4F8w6NK"),
    getDriveImageUrl("https://drive.google.com/open?id=1t8zwoZJ2Oo8wvdNIYD6XXGMQwkc_-MOY"),
    getDriveImageUrl("https://drive.google.com/open?id=1ElQM1nRYvz5_W0rzCUwvPXXZPGYwk4Wy"),
    getDriveImageUrl("https://drive.google.com/open?id=1cPsWGUaOjLZ2A-a0b3ENbOL5F_AvANvm"),
    getDriveImageUrl("https://drive.google.com/open?id=1GrbLSg74WuDcRz-VmwjisiJa1zuW-06-"),
  ],
  endPrice: 722000000,
    tanggalLelang: "2027-01-07",
    batasWaktuLelang: "-",
    jamLelang: "10:00 WIB",
},
{
  id: "RLI_ELP_0352", // <-- ADRIAN VITO
  title: "AGUNAN LELANG RUMAH CLUSTER",
  isHidden: true,
  type: "Rumah",
  location: "Cluster De Residence Blok SA17.5 No. 45, Kel. Setiaasih, Kec. Tarumajaya Kab. Bekasi, Prov. Jawa Barat",
  provinsi: "Jawa Barat",
  kota: "Bekasi",
  landArea: 90,
  buildingArea: 36,
  certificateType: "SHGB",
  description:
  `- 3 menit dari Rumah Sakit Taman Harapan Baru
- 10 menit dari Ruko Pasadena
- 13 menit dari Grand Lucky Harapan Indah
- 14 menit dari Universitas Esa Unggul Bekasi
- 20 menit dari Mall Grand Cakung`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1S4EwoF3tq_fXsCQ73xbMCrOeUKUul70g"),
    getDriveImageUrl("https://drive.google.com/open?id=1I591oBiazSdjkNt9G8zvdP_QSmsLf6O5"),
    getDriveImageUrl("https://drive.google.com/open?id=1_qVWX-Ic5TNGgGW1ePHtDq5U2JN45XDC"),
    getDriveImageUrl("https://drive.google.com/open?id=1y23Ol85mWCaJH8Whpai4C9bWI3CXQXqw"),
    getDriveImageUrl("https://drive.google.com/open?id=1NC_kLA2ck8EP5gcI_dP8MCVRnaRfhhsP"),
    getDriveImageUrl("https://drive.google.com/open?id=15zGwNOPToNL9d3pNOYsrb-graI_pjR22"),
    getDriveImageUrl("https://drive.google.com/open?id=177Yu4t5YgtCw1L3Na1cGQDG49zCKXESk"),
  ],
  endPrice: 670320000,
    tanggalLelang: "2027-01-19",
    batasWaktuLelang: "-",
    jamLelang: "09:30 WIB",
},
{
  id: "RLI_ELP_0350", // <-- LILI SETIAWAN
  title: "AGUNAN LELANG RUMAH TIGA LANTAI",
  isHidden: true,
  type: "Rumah",
  location: "Jl. Rasamala II No. 37, RT.007 RW.009, Kelurahan Menteng Dalam Kecamatan Tebet, Kota Jakarta Selatan, Prov. DKI Jakarta",
  provinsi: "DKI Jakarta",
  kota: "Jakarta Selatan",
  landArea: 37,
  buildingArea: 77,
  certificateType: "SHM",
  description:
  `- 7 menit dari Medistra Hospital
- 16 menit dari Ashta District 8
- 17 menit dari Grand Indonesia
- 21 menit dari GBK Senayan
- 22 menit dari Monumen Nasional`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1yvYMrkyomTzWwCNahT1lw_NPkhR6ULh5"),
    getDriveImageUrl("https://drive.google.com/open?id=1ckXKHM8Z1GvzcOwHw4LhZGbHJq5FG0mR"),
    getDriveImageUrl("https://drive.google.com/open?id=1kjcCpHcVQjD9I_0VRBLuLgILLUahFboA"),
    getDriveImageUrl("https://drive.google.com/open?id=1dGkgZziV_EUXrxGDCDbtui9qnje1gqv4"),
    getDriveImageUrl("https://drive.google.com/open?id=1L_rh-JyCq4h2aWZfDjAdD3mK9dLfi9iP"),
    getDriveImageUrl("https://drive.google.com/open?id=1DYFX02tjEua2z74GsNYlDd0nsYNtgi3w"),
  ],
  endPrice: 584000000,
    tanggalLelang: "2027-01-13",
    batasWaktuLelang: "-",
    jamLelang: "10:30 WIB",
},
{
  id: "RLI_ELP_0349", // <-- ERI HERWANTO
  title: "AGUNAN LELANG RUMAH CLUSTER MODERN",
  isHidden: true,
  type: "Rumah",
  location: "Perum. Trevista Hill, Cluster Menteng Residence Blok F No. 02, Kelurahan Pondok Petir, Kecamatan Bojongsari, Kota Depok, Provinsi Jawa Barat",
  provinsi: "Jawa Barat",
  kota: "Depok",
  landArea: 84,
  buildingArea: 36,
  certificateType: "SHM",
  description:
  `- 7 menit dari Arina Waterpark
- 10 menit dari The Park Sawangan
- 14 menit dari Terminal Pondok Cabe
- 18 menit dari Universitas Pamulang (Kampus 2)
- 20 menit dari RS Hermina Serpong`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1dzYpOeu7DSLT_dE-3_Fxzrnx1NIg19gQ"),
    getDriveImageUrl("https://drive.google.com/open?id=1PcU6ZMBRZKOibWEoYZDsKzjWXBp3EVez"),
    getDriveImageUrl("https://drive.google.com/open?id=1M-TbgabWTSmGE870eszuzgj6Izx2_N_r"),
    getDriveImageUrl("https://drive.google.com/open?id=1woVOEVzyuxr465c6y7D6yhjQ8LeVYC92"),
    getDriveImageUrl("https://drive.google.com/open?id=1uMaCk3wZx0WoJLQ1--1NMG1ZpAKB42j9"),
    getDriveImageUrl("https://drive.google.com/open?id=1h0uAtgRDIqe-HwRHaAhpVYr4iTg8p0Vy"),
    getDriveImageUrl("https://drive.google.com/open?id=1KqK6OOjf_8D5K_US2ZMB58PnbmfVTDG2"),
    getDriveImageUrl("https://drive.google.com/open?id=1hp7z4YVrgyjNTl03rwJr4kGHcuV05S3q"),
    getDriveImageUrl("https://drive.google.com/open?id=1YDH4RkPIPruxWFk_MBE4WGwqweW2diiC"),
    getDriveImageUrl("https://drive.google.com/open?id=1r9EsfKuZDYMb4SJugcBTYO82teoCWGX1"),
  ],
  endPrice: 481050000,
    tanggalLelang: "2027-02-03",
    batasWaktuLelang: "-",
    jamLelang: "11:30 WIB",
},
{
  id: "RLI_ELP_0348", // <-- DICKY MAHENDRA
  title: "AGUNAN LELANG UNIT APARTEMEN",
  isHidden: true,
  type: "Apartemen",
  location: "Apartemen Bogor Icon North Pool Type Studio Lantai 15 No. B1531, Kel. Cibadak, Kec. Tanah Sareal, Kota Bogor, Provinsi Jawa Barat",
  provinsi: "Jawa Barat",
  kota: "Bogor",
  landArea: 0,
  buildingArea: 22.28,
  certificateType: "SHMASRS",
  description:
  `- 6 menit dari RS Hermina Bogor
- 11 menit dari Plaza Jambu Dua
- 13 menit dari Taman Air Mancur
- 17 menit dari Sekolah Vokasi IPB
- 19 menit dari Gerbang Tol Bogor 1`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1Xk9lT3QLW7ecoWzW_JNj8-1pCItW1eUI"),
    getDriveImageUrl("https://drive.google.com/open?id=1w3ZPXJ2ceGGs-QoT5qopkTEqPNA_dxNI"),
    getDriveImageUrl("https://drive.google.com/open?id=1u1o31wKbg5ZO_o80M-mi0D4wiA4Y39Ps"),
    getDriveImageUrl("https://drive.google.com/open?id=1zeI9HkHEhYpf8QL7OZJRWJBzvt-NeHUI"),
    getDriveImageUrl("https://drive.google.com/open?id=18lBJMpxqUYyoeUICafW7OweU3Pvlj-0t"),
    getDriveImageUrl("https://drive.google.com/open?id=1NxDh2b4cgeLaXeLwWAftCJ_P8Tj8G4t9"),
    getDriveImageUrl("https://drive.google.com/open?id=1xMijgBBdjPNr0uGraKyEps03pOU4aiIg"),
    getDriveImageUrl("https://drive.google.com/open?id=1sGJn92epdHQ4wIUc87wEZYcNPIn385kb"),
    getDriveImageUrl("https://drive.google.com/open?id=1sw7EWhk-pM_iMo1-PLdF80gFs5q780QV"),
  ],
  endPrice: 425548000,
    tanggalLelang: "2027-01-19",
    batasWaktuLelang: "-",
    jamLelang: "10:25 WIB",
},
{
  id: "RLI_ELP_0347", // <-- HABIB NASIRUDIN (Rumah & Tempat Usaha)
  title: "SEGERA LELANG RUMAH & TEMPAT USAHA",
  isHidden: true,
  type: "Rumah",
  location: "Jalan Nur Kholis Majid Gang 02/09 RT. 05 RW.04 Desa Denanyar, Kec. Jombang, Kab. Jombang, Provinsi Jawa Timur",
  provinsi: "Jawa Timur",
  kota: "Jombang",
  landArea: 147,
  buildingArea: 139,
  certificateType: "SHM",
  description:
  `- 4 menit dari Krakatau Sport Centre
- 4 menit dari Pasar Legi Jombang
- 5 menit dari SMPN 4 Jombang
- 7 menit dari RSUD Kabupaten Jombang
- 7 menit dari Polres Jombang`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1g9z51K3sHoj2tPlvQ0Hf5p0zkGrsXlBH"),
    getDriveImageUrl("https://drive.google.com/open?id=1fRw9f0oMFZVztGIUO3NWjJVQlST90PPe"),
    getDriveImageUrl("https://drive.google.com/open?id=1AEft_IKg4ou7IEInwfkOZ2Bh8uUsvgeZ"),
  ],
  endPrice: 410000000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0346", // <-- ABDUL HAMID
  title: "AGUNAN LELANG RUMAH TINGGAL",
  isHidden: true,
  type: "Rumah",
  location: "Perumahan Griya Artha Sepatan Blok B2 No. 15, Desa Gintung, Kecamatan Sukadiri, Kabupaten Tangerang, Provinsi Banten",
  provinsi: "Banten",
  kota: "Tangerang",
  landArea: 69,
  buildingArea: 30,
  certificateType: "SHGB",
  description:
  `- 10 menit dari Taman Kota Sepatan
- 11 menit dari RS UniMedika Sepatan
- 12 menit dari Pasar Sepatan Tangerang
- 13 menit dari SMAN 11 Kab. Tangerang
- 45 menit dari Bandara Internasional Soekarno Hatta`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=11igUBifCzx0ajsnaHPWii13uNg2z5OaG"),
    getDriveImageUrl("https://drive.google.com/open?id=1azhHBDSdp-17wlvVAOuKM233RBI9jJTT"),
    getDriveImageUrl("https://drive.google.com/open?id=1UR_oeLzwqNOe0WAi5YIkKFMnibsBKpFL"),
  ],
  endPrice: 351910000,
    tanggalLelang: "2026-12-17",
    batasWaktuLelang: "-",
    jamLelang: "10:30 WIB",
},
{
  id: "RLI_ELP_0345", // <-- CHENDYSEN
  title: "SEGERA LELANG RUMAH CLUSTER MINIMALIS",
  isHidden: true,
  type: "Rumah",
  location: "Perum Citaville Blok C2 No. 115, Desa Jagabaya, Kec. Parung Panjang, Kab. Bogor, Provinsi Jawa Barat",
  provinsi: "Jawa Barat",
  kota: "Bogor",
  landArea: 60,
  buildingArea: 30,
  certificateType: "SHM",
  description:
  `- 5 menit dari SDN Ciomas 01
- 7 menit dari Klinik HMS Medika
- 10 menit dari Taman Argejana
- 11 menit dari Wisata Jati Ombo
- 20 menit dari Stasiun Parung Panjang`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1DIzyr09gYqjvW-wOH8wRRVT8HhugQWDe"),
    getDriveImageUrl("https://drive.google.com/open?id=1BplSVaTv85L3zwkOTf4vTKw7T4Y6po3u"),
    getDriveImageUrl("https://drive.google.com/open?id=1rDlwgNwbcBRyazBSYfXPgVv4F__-lpfP"),
  ],
  endPrice: 320100000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0343", // <-- TEGUH PRASETYO
  title: "SEGERA LELANG RUMAH TINGGAL MINIMALIS",
  isHidden: true,
  type: "Rumah",
  location: "Perumahan Griya Sukamekar Permai Blok A.3 No. 4, Desa Sukamekar, Kecamatan Sukawangi, Kabupaten Bekasi, Provinsi Jawa Barat",
  provinsi: "Jawa Barat",
  kota: "Bekasi",
  landArea: 60,
  buildingArea: 36,
  certificateType: "SHM",
  description:
  `- 8 menit dari Pasar Muara
- 8 menit dari SPBU Pertamina 34.17602
- 13 menit dari Yayasan Al-Bayan
- 18 menit dari Gerbang Tol Gabus
- 31 menit dari Summarecon Crown Gading`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=14oju4S7i7XHmsl8GdzF1PYWjHGxcM1XT"),
    getDriveImageUrl("https://drive.google.com/open?id=1FEFS2na8IZ1BHXeyGdkCfhnLF552Tfsh"),
    getDriveImageUrl("https://drive.google.com/open?id=1YtGZkKsbi07iXNlG3qHL-fXj9JeKM1yD"),
    getDriveImageUrl("https://drive.google.com/open?id=1vqmlCkCXXglipCXRrAqAOrmTWGxvNwjZ"),
    getDriveImageUrl("https://drive.google.com/open?id=1ygIT3tfQGDwDjNgjfgCtNMxiJ9X7_PB6"),
    getDriveImageUrl("https://drive.google.com/open?id=1wXyyUgASbEEf7rQ8kphu-t0JAYxPytLW"),
    getDriveImageUrl("https://drive.google.com/open?id=1aG1fagn1gXX1MENttCNH1Ef6NJ1guv96"),
  ],
  endPrice: 250308000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0342", // <-- SUCI NURWULAN HIDAYATI
  title: "AGUNAN LELANG RUMAH MURAH KAWASAN PARIWISATA",
  isHidden: true,
  type: "Rumah",
  location: "Perumahan Sonas Badean Rata Blok C23, Desa Badean, Kec. Blimbingsari, Kab. Banyuwangi",
  provinsi: "Jawa Timur",
  kota: "Banyuwangi",
  landArea: 60,
  buildingArea: 30,
  certificateType: "SHGB",
  description:
  `- 3 menit dari Balai Desa Sukojati
- 7 menit dari Pantai Sukojati
- 11 menit dari Pasar Rogojampi
- 13 menit dari RSI Fatimah Banyuwangi
- 14 menit dari Bandara Banyuwangi`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1ptfELKgSZAmmfoK0o4Jcow0ToW_VxCUW"),
    getDriveImageUrl("https://drive.google.com/open?id=1dvqoWWLKVy1hSh15T6EYZu-IZS9tmMEg"),
    getDriveImageUrl("https://drive.google.com/open?id=14534rMSxDskcWX2sAOQRnzcMFfTFWSw7"),
    getDriveImageUrl("https://drive.google.com/open?id=1IJxYpo4yofHk5ufbnaoSr0-KR5dZHECI"),
  ],
  endPrice: 140000000,
    tanggalLelang: "2026-12-15",
    batasWaktuLelang: "-",
    jamLelang: "11:00 WIB",
},
{
  id: "RLI_ELP_0341", // <-- HABIB NASIRUDIN (Tanah Kosong)
  title: "SEGERA LELANG TANAH KOSONG",
  isHidden: true,
  type: "Tanah",
  location: "Dusun Kwaron, Desa Kwaron, Kec. Diwek, Kab. Jombang, Provinsi Jawa Timur",
  provinsi: "Jawa Timur",
  kota: "Jombang",
  landArea: 103,
  buildingArea: 0,
  certificateType: "SHM",
  description:
  `- 3 menit dari Pabrik Gula Tjoekir
- 4 menit dari Pondok Pesantren Hudaya
- 4 menit dari Kantor Desa Keras
- 4 menit dari Pasar Cukir Jombang
- 7 menit dari RSNU Jombang`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1FoVHk6eUtkyGwkDcK2xI5TaDxGZaf1ZW"),
    getDriveImageUrl("https://drive.google.com/open?id=13SuW2l2noC7cL4u-3wze-RuTbXc8-3KP"),
    getDriveImageUrl("https://drive.google.com/open?id=1UfK82STZ6Z0xzxIW0Xi1nD13xhxT6QD5"),
  ],
  endPrice: 114200000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0340", // <-- RICKY INDRA SANDY S
  title: "AGUNAN LELANG RUMAH TINGGAL KAWASAN PARIWISATA",
  isHidden: true,
  type: "Rumah",
  location: "Perumahan Sonas Badean Rata Blok D16, Desa Badean, Kec. Blimbingsari, Kab. Banyuwangi",
  provinsi: "Jawa Timur",
  kota: "Banyuwangi",
  landArea: 60,
  buildingArea: 30,
  certificateType: "SHGB",
  description:
  `- 3 menit dari Balai Desa Sukojati
- 7 menit dari Pantai Sukojati
- 11 menit dari Pasar Rogojampi
- 13 menit dari RSI Fatimah Banyuwangi
- 14 menit dari Bandara Banyuwangi`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1bjJLdde2s4ttHZdb5loI9usk8qELy7ux"),
    getDriveImageUrl("https://drive.google.com/open?id=1tYIvWlqtJfuHZzFfCd1mEXhI-VAKqTgA"),
    getDriveImageUrl("https://drive.google.com/open?id=1yEmWlY0TLcDTKkx5geVmqPqUngv1ws7H"),
  ],
  endPrice: 110000000,
    tanggalLelang: "2026-12-15",
    batasWaktuLelang: "-",
    jamLelang: "11:00 WIB",
},
  {
  id: "RLI_ELP_0339", // <-- CV. ESA SUKSES HANDALAN
  title: "SEGERA LELANG TANAH & SHOWROOM",
  isHidden: true,
  type: "Komersial",
  location: "Jalan Raya Lemahabang (Jalan Raya Urip Sumoharjo) KM 59, Desa Tanjung Baru, Kec. Cikarang Timur, Kab. Bekasi, Jawa Barat",
  provinsi: "Jawa Barat",
  kota: "Bekasi",
  landArea: 9880,
  buildingArea: 2984,
  certificateType: "SHM",
  description:
  `- 6 menit dari RS As-Shofwan
- 9 menit dari Perumahan Taman Permata Indah
- 15 menit dari Swiss-belhotel Karawang
- 17 menit dari Jababeka Golf & Country Club
- 18 menit dari Resinda Park Mall`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1S-YvcBPD7RZHLGESThHkpJW6fY63vodS"),
    getDriveImageUrl("https://drive.google.com/open?id=1EjBHoRpe7q3Toibr6fbyWE4-B6cJsV5O"),
    getDriveImageUrl("https://drive.google.com/open?id=1pL1Wa5m9XUQYIxLV_E9uKr0U4Z6WnhIC"),
    getDriveImageUrl("https://drive.google.com/open?id=12jl706wD8ZZb3OQdhgL0S_NQgmb39bLN"),
    getDriveImageUrl("https://drive.google.com/open?id=1mxUb0h5cIfZr6DdU6jABh-3VjWA_35g5"),
    getDriveImageUrl("https://drive.google.com/open?id=146wzNnFIaxcvOjFY7PRnjrlMM9qCtC_1"),
    getDriveImageUrl("https://drive.google.com/open?id=1CcPH03DdPaUQqKoiUZK43gxCvzfM2ifz"),
    getDriveImageUrl("https://drive.google.com/open?id=1P67MnTJdVAlckkIRhLBDLmu3YuukWEQy"),
    getDriveImageUrl("https://drive.google.com/open?id=1QuejaoUxXEbTPIWeIWzxjojF9DA1QIxw"),
    getDriveImageUrl("https://drive.google.com/open?id=14yDsj8ga4OnkP8g0BsXz_lItBjM5UECS"),
  ],
  endPrice: 42399560000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0338", // <-- PT. TRIJAYA TIRTA DHARMA
  title: "AGUNAN LELANG PABRIK PRODUKSI AIR MINUM",
  isHidden: true,
  type: "Pabrik",
  location: "Jl. Saleh Raja Kesuma Yudha No. 121, Kel. Sukarame II, Kec. Teluk Betung Barat, Kota Bandar Lampung",
  provinsi: "Lampung",
  kota: "Bandar Lampung",
  landArea: 17522,
  buildingArea: 2922,
  certificateType: "SHGB",
  description:
  `- 3 menit dari Rumah Sakit Dr. A. Dadi Tjokrodipo
- 6 menit dari Pasar Cimeng
- 7 menit dari Pengadilan Negeri Tanjung Karang
- 8 menit dari Grand Mercure Lampung
- 10 menit dari Mall Kartini`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1VHjus8DfIFZXCp-n5kYyG7L3O6bmN64v"),
    getDriveImageUrl("https://drive.google.com/open?id=1EuiPd3XvdNbx7XKNcSMlZr_1Gkoo3ojb"),
    getDriveImageUrl("https://drive.google.com/open?id=1V1hza2llagQXZXn3LkyAmU42JL441a1C"),
    getDriveImageUrl("https://drive.google.com/open?id=1ygx-yI29HvR7DsgbrmNL-mpAjAVVOWWv"),
    getDriveImageUrl("https://drive.google.com/open?id=1mbEpmySg34Dh5L7V5yyiyOXrSHwmRsXt"),
    getDriveImageUrl("https://drive.google.com/open?id=1MMEWKpmKPtxFlrmSaGkmE25vEp-oSXr6"),
    getDriveImageUrl("https://drive.google.com/open?id=1qSXVvbHQW4XicnYnleY8ebURAHyQNsxT"),
    getDriveImageUrl("https://drive.google.com/open?id=1Wji080XvZ3UeWx9f6Ax3mAx0QOWfQ7HH"),
  ],
  endPrice: 11400000000,
  tanggalLelang: "2026-12-02",
  batasWaktuLelang: "-",
  jamLelang: "10:00 WIB",
},
{
  id: "RLI_ELP_0337", // <-- PT. DWIJALLA KARSA (SHGB)
  title: "AGUNAN LELANG RUKO KANTOR STRATEGIS",
  isHidden: true,
  type: "Ruko",
  location: "Komplek Rukan Avenue Jakarta Garden City No. 8-088, Kel. Cakung Timur, Kec. Cakung, Kota Jakarta Timur",
  provinsi: "DKI Jakarta",
  kota: "Jakarta Timur",
  landArea: 136,
  buildingArea: 384.5,
  certificateType: "SHGB",
  description:
  `- 6 menit dari RS Mayapada Jakarta Timur
- 6 menit dari AEON Mall JGC
- 7 menit dari SIS Kelapa Gading
- 10 menit dari jakarta Garden City
- 13 menit dari Hotel Santika Premiere`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1CDM9Qwh5lkpq4dM2-4nvoiMK6HzsxyMY"),
    getDriveImageUrl("https://drive.google.com/open?id=1M0IIZXXrX6KaX2QgESdJwX81sWFMSoFT"),
    getDriveImageUrl("https://drive.google.com/open?id=1VLJvBtGmATIbIvd7iteyUSWKnZzYzzrW"),
    getDriveImageUrl("https://drive.google.com/open?id=1LAjsTvyZUVA4HD1cLQVdML3xwEptHbr7"),
    getDriveImageUrl("https://drive.google.com/open?id=1ZMFTzmDWBTPnfEAbFBTKhtnnWrFx5whS"),
    getDriveImageUrl("https://drive.google.com/open?id=1LJ3w7fWeXcexd5UvgyzKqvcpSJYK22Gf"),
    getDriveImageUrl("https://drive.google.com/open?id=1odlyiWzNM0gBekdDDh5eNmmZj3VGnm45"),
    getDriveImageUrl("https://drive.google.com/open?id=1qKjqhKTfajx9bTUss9tmag5Fn34pM0vj"),
    getDriveImageUrl("https://drive.google.com/open?id=1imzi7ogGQ8xMo8EAhXJRkZk-WlPaxXXB"),
    getDriveImageUrl("https://drive.google.com/open?id=1mcvbO-wzfZESavVD2_S6tQvTTuuoCESg"),
  ],
  endPrice: 6232745000,
  tanggalLelang: "2027-01-19",
  batasWaktuLelang: "-",
  jamLelang: "10:15 WIB",
},
{
  id: "RLI_ELP_0335", // <-- YORIKO
  title: "SEGERA LELANG TANAH KOSONG JALAN RAYA UTAMA",
  isHidden: true,
  type: "Tanah",
  location: "Jl. Raya Sedati, Desa Wedi, Kec. Gedangan, Kab. Sidoarjo, Provinsi Jawa Timur",
  provinsi: "Jawa Timur",
  kota: "Sidoarjo",
  landArea: 1368,
  buildingArea: 0,
  certificateType: "SHGB",
  description:
  `- 1 menit dari Perumahan Gedangan Indah Asri
- 2 menit dari SMAN 1 Gedangan
- 3 menit dari Pasar Gedangan
- 6 menit dari Stasiun Gedangan
- 8 menit dari Puskesmas Sedati`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1IUnoYX4BZRKvlGqe1yi9-3ILnszXEfdZ"),
    getDriveImageUrl("https://drive.google.com/open?id=1nTF5BUVydqG7Us4cPGOdiiPHoSKYRDgd"),
    getDriveImageUrl("https://drive.google.com/open?id=1VMTCJFJE8m9LUFiz1sw7oduLVMOpHQWB"),
    getDriveImageUrl("https://drive.google.com/open?id=1ZLEDL9PJ1wPMA5cNLNRARV3wSqaoQP08"),
    getDriveImageUrl("https://drive.google.com/open?id=1Ri12v4qQOxW8Bf4TCSkpNcdX3R8YLqw0"),
    getDriveImageUrl("https://drive.google.com/open?id=1UKS_parX1UiUy0zZXrvnaEQaX_KxWv4j"),
    getDriveImageUrl("https://drive.google.com/open?id=1nHc-_sg3ykag15Y41vvVUoGkE_zcwm-J"),
  ],
  endPrice: 5978000000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0334", // <-- PT. SUMBER GRATIA MANDIRI
  title: "AGUNAN LELANG TANAH & BANGUNAN USAHA SERBAGUNA",
  isHidden: true,
  type: "Komersial",
  location: "Desa Pintu, Kecamatan Jenangan, Kabupaten Ponorogo, Provinsi Jawa Timur",
  provinsi: "Jawa Timur",
  kota: "Ponorogo",
  landArea: 5529,
  buildingArea: 1422,
  certificateType: "SHM",
  description:
  `- 2 menit dari Balai Desa Pintu
- 4 menit dari Taman Wengker
- 7 menit dari Pasar Jenangan
- 8 menit dari SMP Negeri 1 Jenangan
- 15 menit dari Rumah Sakit Umum Aisyiyah Ponorogo`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=13hoeanokhDiVxIgDWrqqOViWBcw5Tyre"),
    getDriveImageUrl("https://drive.google.com/open?id=1jTdfnq6JybYEsYVGPcaIXkz-FJC9lJR7"),
    getDriveImageUrl("https://drive.google.com/open?id=1V7Yr1pjxvIvK5XGz0KytAlYu9ThuY4LB"),
    getDriveImageUrl("https://drive.google.com/open?id=1dSM0Ke_hA7Ky4iiEAWIJKa3hNiCmT6Bg"),
  ],
  endPrice: 5955050000,
  tanggalLelang: "2026-12-07",
  batasWaktuLelang: "-",
  jamLelang: "11:30 WIB",
},
{
  id: "RLI_ELP_0333", // <-- PT. AGUNG MUSTIKA SELARAS
  title: "SEGERA LELANG GUDANG & KANTOR KAWASAN INDUSTRI",
  isHidden: true,
  type: "Gudang",
  location: "Jl. KH. Ahmad Sanusi No 29, Kel. Dukakarya, Kec. Warungdoyong, Kota Sukabumi, Provinsi Jawa Barat",
  provinsi: "Jawa Barat",
  kota: "Sukabumi",
  landArea: 920,
  buildingArea: 563,
  certificateType: "SHM",
  description:
  `- 4 menit dari RSI Assyifa Sukabumi
- 5 menit dari Pasar Degung
- 7 menit dari Alun-Alun Kota Sukabumi
- 11 menit dari Citimall Sukabumi
- 12 menit dari Stasiun Sukabumi`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=142Y9ZZEmZLqX2TYtEvCBZ2dwtUcxQzn6"),
    getDriveImageUrl("https://drive.google.com/open?id=1R5P9-MOutbHjGLO9yhFGFYb6iAAdmGpg"),
    getDriveImageUrl("https://drive.google.com/open?id=1AYmlmkrWMwcV-2lb7lMRj0U5tVQZgaVN"),
    getDriveImageUrl("https://drive.google.com/open?id=15kLZs7zsorsC7dQ7qtba3LF3R29Z1TlE"),
    getDriveImageUrl("https://drive.google.com/open?id=1tGvi_zWvjvl2vMMgCoZm_7yXO2FzfpnX"),
    getDriveImageUrl("https://drive.google.com/open?id=1oJn1BfOQur9zkI9mndLePkkvk6pLSsJq"),
    getDriveImageUrl("https://drive.google.com/open?id=1JOOyaWxUCsaXJZ7y0DV3u18M6UGM-00I"),
    getDriveImageUrl("https://drive.google.com/open?id=1GgSSdtfzGFfrtQDtGbPSOk7TaehYykOk"),
  ],
  endPrice: 5520000000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0332", // <-- PT. JUNIOR CAHAYA INDONESIA
  title: "AGUNAN LELANG HUNIAN NYAMAN",
  isHidden: true,
  type: "Rumah",
  location: "Perumahan Deltasari Indah Blok AX-34, Desa Kureksari, Kecamatan Waru, Kabupaten Sidoarjo, Provinsi Jawa Timur",
  provinsi: "Jawa Timur",
  kota: "Sidoarjo",
  landArea: 270,
  buildingArea: 263,
  certificateType: "SHM",
  description:
  `- 4 menit ke RS Mitra Keluarga Waru
- 6 menit ke Lotte Grosir Sidoarjo
- 13 menit ke Gerbang Tol Waru Utama
- 17 menit ke Royal Plaza
- 18 menit ke Bandara Internasional Juanda`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1QRnXqfv03uMf71fNcORHxTXGSjXJxOWR"),
    getDriveImageUrl("https://drive.google.com/open?id=1hfW0yWVDs1CBj2Pj6i7-aZpejlDRFXYV"),
    getDriveImageUrl("https://drive.google.com/open?id=1wUmph2GJQuNd6D1ealQ1obnQYfpJNwnn"),
  ],
  endPrice: 2065000000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0331", // <-- CV. PURNAMA SELARAS
  title: "SEGERA LELANG RUMAH TINGGAL ASRI",
  isHidden: true,
  type: "Rumah",
  location: "Jalan Pedurenan (Kp. Cigoang) RT. 05 RW. 03, Desa Ciburayut, Kecamatan Cigombong, Kabupaten Bogor, Provinsi Jawa Barat",
  provinsi: "Jawa Barat",
  kota: "Bogor",
  landArea: 1326,
  buildingArea: 325,
  certificateType: "SHM",
  description:
  `- 4 menit dari RS Dharma Husada
- 9 menit dari Stasiun Maseng
- 13 menit dari Wisata Danau Lido
- 16 menit dari Pesantren Terpadu Al-Kahfi
- 17 menit dari Gerbang Tol Cigombong 2`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1zM2IC1SL7cMHMgQrRHoP3wMVYpwqQ1_Y"),
    getDriveImageUrl("https://drive.google.com/open?id=1Afb9WfjdWj9_Sw3SOQUiLZA6p306t-ZT"),
    getDriveImageUrl("https://drive.google.com/open?id=1ovg3Fm7aaaYck6SVX-Nsc68XpDXgWFgO"),
    getDriveImageUrl("https://drive.google.com/open?id=1tphdks58qIbmOzbMCUi0Dw3ABDYw3Tcu"),
    getDriveImageUrl("https://drive.google.com/open?id=1ZF-YIkgZE6aHYjFXIL73T3eIR9Y_l13H"),
    getDriveImageUrl("https://drive.google.com/open?id=13VkgQC470Y9nxvach7yh4IIQ71cCMVV7"),
    getDriveImageUrl("https://drive.google.com/open?id=1yHyCfxXmfZcIEBcoX8p5A8h7tfedNiX6"),
    getDriveImageUrl("https://drive.google.com/open?id=18rFX5Qzk7LfITRgcjSINaI6wXn3FRQs6"),
    getDriveImageUrl("https://drive.google.com/open?id=1vmrH40fBVjY-Z9hfsbZZLUyKn2jy2jai"),
    getDriveImageUrl("https://drive.google.com/open?id=1X0IvYBLuimJDjzuE8ruFiQ9Jc02vDgRp"),
  ],
  endPrice: 1995600000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0330", // <-- PT. DRAJAT SAUDARA UTAMA (Rawamas)
  title: "SEGERA LELANG RUMAH NYAMAN KAWASAN PERUMAHAN",
  isHidden: true,
  type: "Rumah",
  location: "Perumahan Rawamas Blok E No. 19 RT. 003 RW. 007, Desa Jomin Barat, Kec. Kota Baru, Kab. Karawang, Provinsi Jawa Barat",
  provinsi: "Jawa Barat",
  kota: "Karawang",
  landArea: 268,
  buildingArea: 128,
  certificateType: "SHM",
  description:
  `- 2 menit dari Superindo Juanda Cikampek
- 6 menit dari Rumah Sakit Helsa
- 8 menit dari Pasar Induk Cikopo
- 8 menit dari Gerbang Tol Cikampek
- 10 menit dari Stasiun Cikampek`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1kzddRvcu95OZvEbEdDhfgHGGs_9MXOVT"),
    getDriveImageUrl("https://drive.google.com/open?id=1wbo0Z3K80N2ipOBVX9HsnQF1Yzh2T9xE"),
    getDriveImageUrl("https://drive.google.com/open?id=1IiHfB93-cESkFZ5EJ6KvH83BdiKkHPqr"),
    getDriveImageUrl("https://drive.google.com/open?id=1D3OmXM7wGzVKn2mPoVKqSrhL4_0ZPYB0"),
    getDriveImageUrl("https://drive.google.com/open?id=1nV81sk0A-9h-s3uZXI3WAu0s1jSrFKMe"),
    getDriveImageUrl("https://drive.google.com/open?id=1JNPMSYq69EkzxGozWVRODmMkhvpL2Hnh"),
  ],
  endPrice: 1291300000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0329", // <-- LULUK ALIYAH
  title: "SEGERA LELANG RUMAH & TEMPAT USAHA",
  isHidden: true,
  type: "Rumah",
  location: "Jalan Raya Ngoro-Japanan, Dusun Manduromanggunggajah RT 01 RW 01, Desa Manduromanggunggajah, Kecamatan Ngoro, Kabupaten Mojokerto",
  provinsi: "Jawa Timur",
  kota: "Mojokerto",
  landArea: 148,
  buildingArea: 276,
  certificateType: "SHM",
  description:
  `- 4 menit dari RS Dharma Husada
- 8 menit dari Lapangan Gajah Mada
- 10 menit dari Alun-alun Ngoro Mojokerto
- 15 menit dari Stasiun Porong
- 30 menit dari Gerbang Tol Pandaan`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1X-V7PiUNJ_66Leu7KsJk0OheJXMi5NbW"),
    getDriveImageUrl("https://drive.google.com/open?id=1Xa1DJHjhr_kkZBSRFbiUmc_VtWAp9_Z5"),
    getDriveImageUrl("https://drive.google.com/open?id=1DyCpqlAsOAMtNSskvtmJAAwWXM08xhDH"),
    getDriveImageUrl("https://drive.google.com/open?id=1-UCSE4SriuHcWR6JFaFNBW93rdy8SKBS"),
    getDriveImageUrl("https://drive.google.com/open?id=1R12jNyJnTsT7j6IysfPkf4X1n3ctqDml"),
    getDriveImageUrl("https://drive.google.com/open?id=1DcnqpCIPSfYoDHZmS8QR2JVvkqr729g4"),
    getDriveImageUrl("https://drive.google.com/open?id=1x1XdYIYts-4KmPyc8BSvPr0VOIvLvZNL"),
    getDriveImageUrl("https://drive.google.com/open?id=1AFj3lDEJUvIKzVDEeOWVbu2xFufYa9N4"),
    getDriveImageUrl("https://drive.google.com/open?id=1znoHZwq-UVYmPv8sLKfAgtRXGhS4ZJLd"),
    getDriveImageUrl("https://drive.google.com/open?id=1fI_Rt9QAq794PQR9VvWXMOLE_LLSmzTv"),
  ],
  endPrice: 1145000000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0328", // <-- SEPTIAN ARISTA
  title: "SEGERA LELANG RUMAH TINGGAL CLUSTER",
  isHidden: true,
  type: "Rumah",
  location: "Perumahan Citra Raya Cluster Graha Catania Blok U-10 No. 11, Desa Ciakar, Kec. Panongan, Kabupaten Tangerang, Provinsi Banten",
  provinsi: "Banten",
  kota: "Tangerang",
  landArea: 94,
  buildingArea: 56.4,
  certificateType: "SHM",
  description:
  `- 5 menit dari Mall Ciputra Tangerang
- 5 menit dari Pasar Panongan
- 8 menit dari Ciputra Hospital Citra Raya
- 16 menit dari SMAN 4 Kabupaten Tangerang
- 23 menit dari Gerbang Tol Cikupa`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=14l4sak_VJUqP3TOxHsLJqoIk-eLc3qhf"),
    getDriveImageUrl("https://drive.google.com/open?id=1y9iuaXMcyBH0vM394yQCTJrMqkZgc5h4"),
    getDriveImageUrl("https://drive.google.com/open?id=1u488t-EVLExnqq2Tz-bJMG9sMv5ZzSPw"),
    getDriveImageUrl("https://drive.google.com/open?id=1ekbNienjBZz7vUlV45gTnQQLMHloawrl"),
    getDriveImageUrl("https://drive.google.com/open?id=1a1y9mBnXi7OpNT7vTIr7e6rMmyA1GH5N"),
    getDriveImageUrl("https://drive.google.com/open?id=1OJfiFpTQmugSlzusE1Ev5JTwss0Z1twU"),
  ],
  endPrice: 634312000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0327", // <-- PT. DRAJAT SAUDARA UTAMA (Sudirman Green Park)
  title: "SEGERA LELANG RUMAH MINIMALIS KAWASAN PERUMAHAN",
  isHidden: true,
  type: "Rumah",
  location: "Perumahan Sudirman Green Park Blok B3 No. 1 RT. 003 RW. 004, Desa Wancimekar, Kec. Kota Baru, Kab. Karawang, Provinsi Jawa Barat",
  provinsi: "Jawa Barat",
  kota: "Karawang",
  landArea: 125,
  buildingArea: 59,
  certificateType: "SHM",
  description:
  `- 5 menit dari SMPN 4 Kota Baru
- 10 menit dari Stasiun Cikampek
- 11 menit dari Rumah Sakit Persada Medika
- 12 menit dari Mall Cikampek
- 15 menit dari Gerbang Tol Cikampek`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1NYGiNuPY9_IRmn3DqHGivojGMXVm_R4g"),
    getDriveImageUrl("https://drive.google.com/open?id=12Odz47v0411ozRizr-YBIFenVmaUArIe"),
    getDriveImageUrl("https://drive.google.com/open?id=1mZI23u-Z03N9jzpgu9P07e6hVTDInRHH"),
    getDriveImageUrl("https://drive.google.com/open?id=1j_IYZA1kC95lUq_FnJhaJ3IziKmOREWn"),
    getDriveImageUrl("https://drive.google.com/open?id=1K3ZoE8B6rLPVlZ7TYESYDbe8panJUdnm"),
    getDriveImageUrl("https://drive.google.com/open?id=142tKVu_5zzbLMCX-JwYnFQxufHYEKq-H"),
    getDriveImageUrl("https://drive.google.com/open?id=1V7ais_oqL6EN6-zUYqn78CmLu04_CYBO"),
    getDriveImageUrl("https://drive.google.com/open?id=1O7U9dukXJWwn_2Y_3yqf2XAP1XeuudAc"),
    getDriveImageUrl("https://drive.google.com/open?id=1YFDvZUacruYQ-oMQDKQfU7PRw6oRFpjn"),
  ],
  endPrice: 585600000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0326", // <-- NYOMO
  title: "AGUNAN LELANG RUKO 2 LANTAI",
  isHidden: true,
  type: "Ruko",
  location: "Perumahan Grand Mutiara Ayodya, Jl. Ahmad Yani Ruko Grand Mutiara No. 5, Desa Putat, Kec. Purwodadi, Kab. Grobogan, Provinsi Jawa Tengah",
  provinsi: "Jawa Tengah",
  kota: "Grobogan",
  landArea: 81,
  buildingArea: 104,
  certificateType: "SHM",
  description:
  `- 2 menit dari SPBU Pertamina 44.581.01 Nglejok
- 4 menit dari Grand Master Hotel Purwodadi
- 5 menit dari JIG Laksana Mall
- 5 menit dari Pasar Grobogan Purwodadi
- 8 menit dari Simpang 5 Purwodadi`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1p5hVscsOrnBhuRLlrKgYDkWtQlvwEPo5"),
    getDriveImageUrl("https://drive.google.com/open?id=16bkOFOnKNfrXMDXrBmD9hyrPCQLj5IL0"),
    getDriveImageUrl("https://drive.google.com/open?id=1zGjtloPgRqHeBroFls7vc8cKaTvUDAeR"),
    getDriveImageUrl("https://drive.google.com/open?id=19yfIXE1TkRLxvrzabj_1hIRwCt2gjkjY"),
  ],
  endPrice: 490875840,
  tanggalLelang: "2026-12-03",
  batasWaktuLelang: "-",
  jamLelang: "11:00 WIB",
},
{
  id: "RLI_ELP_0324", // <-- PT. BANGUN RINGAN PERKASA
  title: "AGUNAN LELANG 8 BIDANG TANAH KOSONG",
  isHidden: true,
  type: "Tanah",
  location: "Jl. Raya Bandung KM 10 No. 6, Desa Hegarmanah, Kecamatan Sukaluyu, Kabupaten Cianjur, Provinsi Jawa Barat",
  provinsi: "Jawa Barat",
  kota: "Cianjur",
  landArea: 36604,
  buildingArea: 0,
  certificateType: "SHM",
  description:
  `- 2 menit dari SPBU Pertamina 34.432111
- 3 menit dari Tugu Kuda Kosong Cianjur
- 5 menit dari Kantor Pos Cimanggung
- 5 menit dari Pasar Ciranjang
- 18 menit dari Terminal Rawabango`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1uJNo3Qgi1DS-H2g0SZT1Gn3e06c5QM-8"),
    getDriveImageUrl("https://drive.google.com/open?id=1STsDJW6UsOuGMkCj22fRlRvF_hJrfphH"),
    getDriveImageUrl("https://drive.google.com/open?id=1jD0julDEGr5SNkB1LQ2F_aexrlx2gc3D"),
    getDriveImageUrl("https://drive.google.com/open?id=15gjeo3r5APAudzl1rZiObqC5sQn_9pO4"),
    getDriveImageUrl("https://drive.google.com/open?id=1IV1o0zyRaKGAYSd354jP5lZBjskyItwG"),
    getDriveImageUrl("https://drive.google.com/open?id=1jSfFJCIDYQu6LqInhV8EX4Lt5KiAUXoZ"),
    getDriveImageUrl("https://drive.google.com/open?id=1iDUfOiUf6buAbPqkwhngsZ4hnMDcDFex"),
    getDriveImageUrl("https://drive.google.com/open?id=1RGTAMyA3ZuO1tg7lbjvg_jl4zYdGs7OS"),
    getDriveImageUrl("https://drive.google.com/open?id=1M8QBXzOvVweqDFP-0qdkedHNigqsf5AX"),
    getDriveImageUrl("https://drive.google.com/open?id=1Q3Ekc2_WNuSJFxmklyflUTVvR8fRwVaS"),
  ],
  endPrice: 27453000000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0323", // <-- CV. MAKMUR JAYA MANDIRI
  title: "AGUNAN LELANG GUDANG, KANTOR & MESS",
  isHidden: true,
  type: "Gudang",
  location: "Jl. Raya Dukuh No. 91, Desa Anggadita, Kecamatan Klari, Kabupaten Karawang, Provinsi Jawa Barat",
  provinsi: "Jawa Barat",
  kota: "Karawang",
  landArea: 7445,
  buildingArea: 3715,
  certificateType: "SHM",
  description:
  `- 2 menit dari Klinik Hafa Medical Center
- 4 menit dari Perumahan Chemco Residence
- 6 menit dari Gerbang Tol Karawang Timur 1
- 10 menit dari Polresta Karawang
- 11 menit dari Terminal Klari-Karawang Timur`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1jPDlHeEaovFr9EXd6ZE-ETfen4eVcA1Z"),
    getDriveImageUrl("https://drive.google.com/open?id=1pf1UneaZXNZqJFdSA3FdeveiYuMqWDO7"),
    getDriveImageUrl("https://drive.google.com/open?id=1CbyNhfvUHlAghzIJLPs2bzAHTgCBdFjC"),
    getDriveImageUrl("https://drive.google.com/open?id=1okJ9Q9rzuBtcNTaawJt_msoTsAC_SJ00"),
    getDriveImageUrl("https://drive.google.com/open?id=1cR2uoqQ0mHGWZlU1sYOSjSaWwak6YuVX"),
    getDriveImageUrl("https://drive.google.com/open?id=1fgaFnNSZACdJJ-ihH36NfGrGGxF5aFci"),
    getDriveImageUrl("https://drive.google.com/open?id=1A0xAYvKFAuKisdrdWs_zbhhRRsNyZsMb"),
    getDriveImageUrl("https://drive.google.com/open?id=1tNsN-M9vGDj6juFOVxpHDf7GdtLaYVbn"),
  ],
  endPrice: 10335200000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0322", // <-- JANUAR TEJASUSILO
  title: "AGUNAN LELANG RUMAH USAHA",
  isHidden: true,
  type: "Rumah",
  location: "Jl. Gading I No. 9 Kel. Gading Kec. Tambaksari Kota Surabaya, Provinsi Jawa Timur",
  provinsi: "Jawa Timur",
  kota: "Surabaya",
  landArea: 578,
  buildingArea: 578,
  certificateType: "SHM",
  description:
  `- 6 menit dari RSIA Kendangsari Surabaya
- 7 menit dari Puskesmas Rangkah Surabaya
- 10 menit dari Apartemen Puncak Dharmahusada
- 12 menit dari Surabaya Expo Center
- 12 menit dari Universitas Airlangga (Kampus C)`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1A5LlRSkTVVn8BDv87YDBnadze6kxq786"),
    getDriveImageUrl("https://drive.google.com/open?id=1SqDJR5wnPgB6YpRdQYx0R5NfX2SY_cyp"),
    getDriveImageUrl("https://drive.google.com/open?id=1ygcoLZoroANoInZ9F1zATjJriOF1xqJD"),
    getDriveImageUrl("https://drive.google.com/open?id=1bz7xvSp0CmZlauH01U2A9ghnzgMK0FuB"),
  ],
  endPrice: 2700000000,
    tanggalLelang: "2026-12-08",
    batasWaktuLelang: "-",
    jamLelang: "10:30 WIB",
},
{
  id: "RLI_ELP_0321", // <-- PT. BINTANG BECINDO PRATAMA
  title: "AGUNAN LELANG GUDANG 1 LANTAI",
  isHidden: true,
  type: "Gudang",
  location: "Komplek Business Central No. B3A & B5, Kel. Putat Lor, Kec. Menganti, Kab. Gresik, Provinsi Jawa Timur",
  provinsi: "Jawa Timur",
  kota: "Gresik",
  landArea: 944,
  buildingArea: 902,
  certificateType: "SHGB",
  description:
  `- 1 menit dari Village Hall Boteng
- 4 menit dari Balai Desa Boboh
- 6 menit dari RSI Cahaya Giri Gresik
- 7 menit dari SPBU Pertamina 54.611.11
- 11 menit dari Pasar Menganti`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1RUijcdAdgmVyEdlpyTnilYQCrmHDBgbX"),
    getDriveImageUrl("https://drive.google.com/open?id=1bDO0yyFLesh2B0yHrdRnVhJv9Ci22hEA"),
    getDriveImageUrl("https://drive.google.com/open?id=1qbNYPTyMtxcE-P9YZ0GiUwvwU_T15tC5"),
  ],
  endPrice: 2551000000,
    tanggalLelang: "2026-12-01",
    batasWaktuLelang: "-",
    jamLelang: "10:00 WIB",
},
{
  id: "RLI_ELP_0320", // <-- SUGIRESKY
  title: "AGUNAN LELANG RUKO, GUDANG & KANTOR",
  isHidden: true,
  type: "Ruko",
  location: "Ruko Sutera Niaga III Blok A No. 8, Kel. Pakulonan, Kec. Serpong Utara, Kota Tangerang Selatan, Provinsi Banten",
  provinsi: "Banten",
  kota: "Tangerang Selatan",
  landArea: 83,
  buildingArea: 211,
  certificateType: "SHGB",
  description:
  `- 3 menit dari Halte Serpong Pakulonan
- 4 menit dari Pasar 8 Alam Sutera
- 4 menit dari RS EMC Alam Sutera
- 12 menit dari SMAN 7 Tangerang Selatan
- 17 menit dari Gerbang Tol Tangerang`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1hDfsFCLHNSdbkyjNWG0XKBxWqbSfLQ1S"),
    getDriveImageUrl("https://drive.google.com/open?id=1yRNmlP5f9koD5VukI01AZivuhDd-7_b-"),
    getDriveImageUrl("https://drive.google.com/open?id=1PQ8jlNn6wy3pDdhYmzubKM1Bgcr3A9Ig"),
    getDriveImageUrl("https://drive.google.com/open?id=1xouWJ5eC8Ud_sS-l_Z8N6h_5PVwXUO1c"),
    getDriveImageUrl("https://drive.google.com/open?id=1_vQwmMutJkxB-7blGBplYjgwufa1vP_T"),
    getDriveImageUrl("https://drive.google.com/open?id=1AuMxg2qhoWc0rLJgmYSBCVDY9Hitpaa9"),
    getDriveImageUrl("https://drive.google.com/open?id=1uvCQuGqH24FUs52ValsUvAkXa-N7G6xl"),
    getDriveImageUrl("https://drive.google.com/open?id=1lKPGAmMT9cSzJfh4ZUYhRo4D43i9_ngR"),
  ],
  endPrice: 2236600000,
    tanggalLelang: "2027-01-07",
    batasWaktuLelang: "-",
    jamLelang: "09:30 WIB",
},
{
  id: "RLI_ELP_0317", // <-- AGUNG DWI CAHYONO
  title: "AGUNAN LELANG BANGUNAN RUMAH STRATEGIS",
  isHidden: true,
  type: "Rumah",
  location: "Jalan Kedung Asem No. 90, Kelurahan Kedung Baruk, Kecamatan Rungkut, Kota Surabaya, Provinsi Jawa Timur",
  provinsi: "Jawa Timur",
  kota: "Surabaya",
  landArea: 116,
  buildingArea: 110,
  certificateType: "SHM",
  description:
  `- 3 menit dari Transmart Rungkut Surabaya
- 5 menit dari RSUD Eka Candrarini
- 7 menit dari Universitas Dinamika (STIKOM)
- 9 menit dari Gerbang Tol Tambak Sumur 2
- 14 menit dari Royal Plaza Surabaya`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1Qv9sqzMSszjBopsexcavDlWQklNwcR2w"),
    getDriveImageUrl("https://drive.google.com/open?id=1IYhR3Wzzmjyjw42tn7pTs04dGS9Hgqsh"),
    getDriveImageUrl("https://drive.google.com/open?id=186wewlncf5Z88ZEQLV1DHiQmZ3UCi3OG"),
    getDriveImageUrl("https://drive.google.com/open?id=18u40mOnICdyYxJcC0ipbtkYQk7YnDaV9"),
  ],
  endPrice: 630000000,
    tanggalLelang: "2026-12-08",
    batasWaktuLelang: "-",
    jamLelang: "10:30 WIB",
},
{
  id: "RLI_ELP_0316", // <-- WAHYUNING PUTRI
  title: "SEGERA LELANG RUMAH MINIMALIS",
  isHidden: true,
  type: "Rumah",
  location: "Perumahan Taman Anggun Sejahtera 6 Blok A1 No. 09, Desa Suwaluh, Kecamatan Balongbendo, Kabupaten Sidoarjo, Provinsi Jawa Timur",
  provinsi: "Jawa Timur",
  kota: "Sidoarjo",
  landArea: 90,
  buildingArea: 36,
  certificateType: "SHGB",
  description:
  `- 2 menit dari Polsek Balongbendo
- 3 menit dari Universitas Anwar Medika
- 5 menit dari RS Umum Anwar Medika
- 7 menit dari Ramayana Krian Sidoarjo
- 7 menit dari Kraton Waterpark`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1yqFGaS0gCKaQqoC1A9OIfArlpScvbMHl"),
    getDriveImageUrl("https://drive.google.com/open?id=1OgFVlNXTyKVNI9ic8sEXmq0Q_rEqzjoU"),
    getDriveImageUrl("https://drive.google.com/open?id=13BSTA44EYTXpnh1FsW7pRXjDsH84i8iG"),
    getDriveImageUrl("https://drive.google.com/open?id=171Sgqog64PhQN3pZFpUjInp2jGylZezB"),
    getDriveImageUrl("https://drive.google.com/open?id=1lFJP1Y7Cilh8AlkxwjpmvzYVFLqYUxhi"),
    getDriveImageUrl("https://drive.google.com/open?id=1PW7spl8iseKppCFCl0czJjupMcmD7Se3"),
    getDriveImageUrl("https://drive.google.com/open?id=1Q2cSmuXrhYoBpjKqx-iZOcZA0qUi-sxB"),
    getDriveImageUrl("https://drive.google.com/open?id=1KcAwrN1nREhI20k0XFpRv53QyG9GQSIq"),
    getDriveImageUrl("https://drive.google.com/open?id=1k9CWq0dC3vjlxrodU4yrZkRusBEp4rtu"),
  ],
  endPrice: 531000000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0314", // <-- CHAIRIL BAHARUDIN
  title: "AGUNAN LELANG RUMAH TINGGAL 2 LANTAI",
  isHidden: true,
  type: "Rumah",
  location: "Perumahan Anggrek Permai Blok L No. 2, Kelurahan Sukabakti, Kecamatan Curug, Kabupaten Tangerang, Provinsi Banten",
  provinsi: "Banten",
  kota: "Tangerang",
  landArea: 72,
  buildingArea: 69,
  certificateType: "SHM",
  description:
  `- 6 menit dari Aryana Aquaplay Waterpark
- 7 menit dari RS Keluarga Kita
- 7 menit dari SMPN 2
- 7 menit dari Pasar Modern Paramount Petals
- 21 menit dari Gerbang Tol Bitung`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1caP66JcAN05EPQjY8k0j2NLBd0iNV7sl"),
    getDriveImageUrl("https://drive.google.com/open?id=1thcIpSHU-5GFHExJc_NlzCZ67rdYtEMK"),
    getDriveImageUrl("https://drive.google.com/open?id=1r4V18Ua0YU8GJRzhPG_u90eaF1tvEtEq"),
    getDriveImageUrl("https://drive.google.com/open?id=1XH0Cf6obuIcZtEM7leVb1EONFDSy2War"),
    getDriveImageUrl("https://drive.google.com/open?id=1Iq889f_9n_YM9wvNw0KeA3zMnBMveNHs"),
    getDriveImageUrl("https://drive.google.com/open?id=1ZVfqYCO7BAd-4doO3dHmp7Df8Cj5zQgS"),
  ],
  endPrice: 459000000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0313", // <-- YALESVAN NUR JAUZI
  title: "AGUNAN LELANG RUMAH TINGGAL 1 LANTAI",
  isHidden: true,
  type: "Rumah",
  location: "Perumahan Permata Green Menganti Regency Blok G3 No. 18, Desa Drancang, Kecamatan Menganti, Kabupaten Gresik, Provinsi Jawa Timur",
  provinsi: "Jawa Timur",
  kota: "Gresik",
  landArea: 96,
  buildingArea: 30,
  certificateType: "SHM",
  description:
  `- 6 menit dari Kantor Desa Drancang
- 7 menit dari SDN Drancang
- 11 menit dari Rumah Sakit Eka Husada
- 13 menit dari Surya Water Boom
- 25 menit dari Gerbang Tol Cerme`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1yyvs3VKDHVvTUUVf8TGGfQp79OQkHfny"),
    getDriveImageUrl("https://drive.google.com/open?id=1nV4YXfI7t5KCxrJmuHqMxua3uFIbsqAo"),
    getDriveImageUrl("https://drive.google.com/open?id=1ZBAnVVn_q2l-Kzyax-OwXtfyyGM-uMCa"),
    getDriveImageUrl("https://drive.google.com/open?id=1ScblYe4_qGEUaxBEzMn68MDFryCeNcQm"),
    getDriveImageUrl("https://drive.google.com/open?id=1I1xfk4gfmA1gIgvASvc4EMIYvDD8X5bA"),
    getDriveImageUrl("https://drive.google.com/open?id=1q0VlTmD5BJ1sTnisIyh4H4XHAdFkhOfq"),
    getDriveImageUrl("https://drive.google.com/open?id=1AR2aEv3tp3j2quHNcpViuRjroUX3_6gB"),
    getDriveImageUrl("https://drive.google.com/open?id=1fwwCxHisLjigJ3jykCrK4EQctE0oxy4F"),
    getDriveImageUrl("https://drive.google.com/open?id=1PL815f9As1aseB4dHw9KDHyIG9NzmSKW"),
  ],
  endPrice: 390000000,
  tanggalLelang: "2026-12-09",
  batasWaktuLelang: "-",
  jamLelang: "10:30 WIB",
},
  {
  id: "RLI_ELP_0312", // <-- PT. MITRA PATI MAS (Pabrik + Mesin Produksi & Alat Berat)
  title: "AGUNAN LELANG PABRIK, GUDANG, KANTOR, WORKSHOP, MESIN PRODUKSI & ALAT BERAT",
  isHidden: true,
  type: "Pabrik",
  location: "Jl. Lingkungan, Desa Ganti Warno, Kec. Pekalongan, Kab Lampung Timur, Prov. Lampung",
  provinsi: "Lampung",
  kota: "Lampung Timur",
  landArea: 52666,
  buildingArea: 15842,
  certificateType: "SHM",
  description:
  `- 6 menit ke Puskesmas Gantiwarno
- 6 menit ke Kantor PLK BP3 Prov Lampung
- 6 menit ke UPTD BBI Holtikultura & Lahan Kering
- 13 menit ke SPBU Codo
- 18 menit ke Perumahan PNS Kota Metro
Detail bangunan:
- Gudang, Pos Jaga, Kantor, Workshop, Rumah Pompa Air Bersih, Rumah Trafo, Kolam Biogas & Kolam Limbah
- 6 Stasiun Mesin Produksi, Power House, 8 Unit Mesin Workshop
- 5 Unit Alat Berat`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1hoDnK_3qhPf4A7Oc9VjcPhKmtLvm3RXJ"),
    getDriveImageUrl("https://drive.google.com/open?id=1o9j3FneOruKGyJNny4cnSgXo5hmDVsJL"),
    getDriveImageUrl("https://drive.google.com/open?id=1dw1Ujx1leYgY-pE-xY3GEEt0mKrBQfyJ"),
    getDriveImageUrl("https://drive.google.com/open?id=13PS-4z5Oz6znJcuz1G9NzMQLX0Bp73w3"),
    getDriveImageUrl("https://drive.google.com/open?id=1ep_ezoG5eR7MruLkIPUrSQU78OYI85Sj"),
    getDriveImageUrl("https://drive.google.com/open?id=13VuZtEVpaLF3CHjRfpjr0nikKl1Bja5n"),
    getDriveImageUrl("https://drive.google.com/open?id=1yU3X9ENKuehGGZW4up-lZlpmrMsW_pT-"),
    getDriveImageUrl("https://drive.google.com/open?id=1292__0SOmRR6xJHs4viOxfkCK5IQyhY0"),
    getDriveImageUrl("https://drive.google.com/open?id=1Cqv0vesa-r_I9qy7ih6LHsq1nRb48SWS"),
    getDriveImageUrl("https://drive.google.com/open?id=132oqrq-K5b8DyFe_mobxlFkeUM5c1l3n"),
  ],
  endPrice: 143468900000,
    tanggalLelang: "2026-12-16",
    batasWaktuLelang: "-",
    jamLelang: "11:00 WIB",
},
{
  id: "RLI_ELP_0311", // <-- PT. MITRA PATI MAS (Pabrik, Gudang, Kantor & Workshop)
  title: "SEGERA LELANG PABRIK, GUDANG, KANTOR & WORKSHOP",
  isHidden: true,
  type: "Pabrik",
  location: "Jl. Lingkungan, Desa Ganti Warno, Kec. Pekalongan, Kab Lampung Timur, Prov. Lampung",
  provinsi: "Lampung",
  kota: "Lampung Timur",
  landArea: 52666,
  buildingArea: 15842,
  certificateType: "SHM",
  description:
  `- 6 menit ke Puskesmas Gantiwarno
- 6 menit ke Kantor PLK BP3 Prov Lampung
- 6 menit ke UPTD BBI Holtikultura & Lahan Kering
- 13 menit ke SPBU Codo
- 18 menit ke Perumahan PNS Kota Metro
Detail bangunan: 3 Pos, Kantor, 7 Gudang, 2 Workshop, Tempat Pengedapan, Rumah Pompa Air Bersih, Rumah Trafo & Toilet`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1xPoA6cEjIoTmXOXJ_x4J_Lzddx-o2HHt"),
    getDriveImageUrl("https://drive.google.com/open?id=1j9ZK9a4gzxAGQayuvFs9I7WESjpE2DO5"),
    getDriveImageUrl("https://drive.google.com/open?id=1-PGrafQsK8_auEh3oL8e_VzyrSqNo3YS"),
    getDriveImageUrl("https://drive.google.com/open?id=1-5x_zlMBe0rbk0IMQMslowPYLgXqbzze"),
    getDriveImageUrl("https://drive.google.com/open?id=1gGaNaudGY0Qa5WmhN9GuazMYFDBBuzRT"),
    getDriveImageUrl("https://drive.google.com/open?id=1ODG1TSbOJrdG1s1r6wiebmBOxwAGCrdy"),
    getDriveImageUrl("https://drive.google.com/open?id=1OhnzLMvZys9fCkBtH7Obu3PaLYvakKJx"),
    getDriveImageUrl("https://drive.google.com/open?id=1w96w-64_DGYkzSdKhzIIvKltgURhPI37"),
    getDriveImageUrl("https://drive.google.com/open?id=10svMGLRdwg-ijNmoothK7O83FVm-t9E0"),
    getDriveImageUrl("https://drive.google.com/open?id=1VjOopbpB-3ZP-ERvnBkiXwvP-fXpFEB6"),
  ],
  endPrice: 44783302000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0310", // <-- PT. BAHTERA DINGGA JAYA (Pabrik, Kantor, Mess dan Mesin)
  title: "AGUNAN LELANG PABRIK, KANTOR, MESS DAN MESIN",
  isHidden: true,
  type: "Pabrik",
  location: "Jl. Raya Pangleseran Km. 15, Desa Parakanlim, Kec. Cikembar, Sukabumi, Prov. Jawa Barat",
  provinsi: "Jawa Barat",
  kota: "Sukabumi",
  landArea: 24175,
  buildingArea: 5266,
  certificateType: "SHM",
  description:
  `Bangunan pabrik produksi kayu, kantor, ruang mekanik, mess, mushola, kantin dan pos jaga
- 1 unit mesin cold press, working pressure 500T top cylinder
- 1 unit mesin automatic calibrating sanding
- 2 unit mesin short core press dryer
- 1 unit mesin boiler
- 1 unit mesin Glue Speader 9ft
- 1 unit mesin Hot Press 15 Layers
Tersedia Listrik Kapasitas 345 KVA dan Air Sumur Artesis`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1kB-P62w7I7RvXshtKqiK6zI4dM_JBW4l"),
    getDriveImageUrl("https://drive.google.com/open?id=1ZFTALhcG-fdgF9OPMEDPhbmwq2RC6-J6"),
    getDriveImageUrl("https://drive.google.com/open?id=1qpMGepLChtUYW-VI_r2YnmA0HriBkrgz"),
    getDriveImageUrl("https://drive.google.com/open?id=1ki17HP7rfI8IdujFeH40jAGs25DlW6BU"),
    getDriveImageUrl("https://drive.google.com/open?id=10LIRWh0McUR2VTV1_-gDSYnQBNQ0TBMl"),
    getDriveImageUrl("https://drive.google.com/open?id=13-k3IIuplGr6ahApUybU_GKbFDq45dY_"),
    getDriveImageUrl("https://drive.google.com/open?id=1ZG6lPSwSXtVYOzBjEeyDoAeUcgW6-pqb"),
    getDriveImageUrl("https://drive.google.com/open?id=1oktAxxV3mcXdh89xNTSFx7VRRzWGEryT"),
  ],
  endPrice: 16719000000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0309", // <-- PT. MITRA PATI MAS (Tanah Posisi Hook)
  title: "SEGERA LELANG TANAH POSISI HOOK DI PUSAT KOTA",
  isHidden: true,
  type: "Tanah",
  location: "Jalan A.H Nasution, Kelurahan Yosorejo, Kecamatan Metro Timur, Kota Metro, Provinsi Lampung",
  provinsi: "Lampung",
  kota: "Metro",
  landArea: 1860,
  buildingArea: 0,
  certificateType: "SHM",
  description:
  `- 1 menit dari Taman Merdeka Kota Metro
- 1 menit dari RSUD Jend. Ahmad Yani Metro
- 2 menit dari Polres Metro
- 3 menit dari Shopping Center Kota Metro
- 6 menit dari Universitas Muhammadiyah Metro`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1rl1cTQuMPQ0_Au2w4tUHKJqBdsv5txGD"),
    getDriveImageUrl("https://drive.google.com/open?id=1B8Kop4DdfO-RZCrTHCx5Wee0_JaneUUc"),
    getDriveImageUrl("https://drive.google.com/open?id=1SkQZmWfYFB7Sg-5XKe-nA8idGl1snNIx"),
    getDriveImageUrl("https://drive.google.com/open?id=1ppXHt8S49Pm_ZOPzsA1ykqYnIf2pQDp2"),
  ],
  endPrice: 8334660000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0308", // <-- DIAN RACHMAWAN
  title: "AGUNAN LELANG RUMAH TINGGAL",
  isHidden: true,
  type: "Rumah",
  location: "Komplek Pakuan I Jalan Sedap Malam 2 No. 3, Kel. Pakuan, Kec. Bogor Selatan, Kota Bogor, Jawa Barat",
  provinsi: "Jawa Barat",
  kota: "Bogor",
  landArea: 600,
  buildingArea: 482,
  certificateType: "SHM",
  description:
  `- 5 menit ke Lippo Plaza Ekalokasari
- 6 menit ke Dinas Perhubungan Kota Bogor
- 11 menit ke Mayapada Hospital Bogor
- 12 menit ke Water Park SKI
- 15 menit ke Gerbang Tol Ciawi`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1krb247F8JWMX5Q1AM7kjWMcqQcyks1yO"),
    getDriveImageUrl("https://drive.google.com/open?id=13Mt55ECPcc_FVGfY7yjF8_xJSyIkoQQL"),
    getDriveImageUrl("https://drive.google.com/open?id=155xSV0geR8Ex8rIUdIsgbGPfe_Sj-xgy"),
    getDriveImageUrl("https://drive.google.com/open?id=1GNOPsNqoNAyFTfgcnFFPenj9JEJz7UD6"),
  ],
  endPrice: 4188142000,
  tanggalLelang: "2026-12-03",
  batasWaktuLelang: "-",
  jamLelang: "10:00 WIB",
},
{
  id: "RLI_ELP_0307", // <-- CV. ARTA DUTA KENCANA (bidang 2)
  title: "AGUNAN LELANG TANAH PEKARANGAN",
  isHidden: true,
  type: "Tanah",
  location: "Jl. Raya Randegansari, Komplek Perumnas Kota Baru Blok 12 G/N-25, Desa Randegansari, Kecamatan Driyorejo, Kabupaten Gresik, Provinsi Jawa Timur",
  provinsi: "Jawa Timur",
  kota: "Gresik",
  landArea: 470,
  buildingArea: 0,
  certificateType: "SHGB",
  description:
  `- 2 menit dari SPBU Pertamina 54.611.34
- 4 menit dari RS Randegansari Husada
- 4 menit dari Sentraland Driyorejo Gresik
- 5 menit dari Citraland Driyorejo CBD
- 7 menit dari Gerbang Tol Driyorejo 3`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1ZNvrBEvpjvELkfH33OijSwS3Bps-qMku"),
    getDriveImageUrl("https://drive.google.com/open?id=1pwMtC8d76Q14x7ekxN-SdZcZXeXh6ZMB"),
    getDriveImageUrl("https://drive.google.com/open?id=1E1KmN9MsDQvFpZaeK5F3vfQbyN4Q8NZ8"),
    getDriveImageUrl("https://drive.google.com/open?id=1ERPavwCXqSkGLfRnqQv_boIhQcvnnxmX"),
    getDriveImageUrl("https://drive.google.com/open?id=1e9heV3VrKdj5EjGpaHMft16re2Ww449t"),
  ],
  endPrice: 1600000000,
    tanggalLelang: "2026-12-10",
    batasWaktuLelang: "-",
    jamLelang: "11:00 WIB",
},
{
  id: "RLI_ELP_0306", // <-- CV. ARTA DUTA KENCANA (bidang 1)
  title: "AGUNAN LELANG TANAH PEKARANGAN",
  isHidden: true,
  type: "Tanah",
  location: "Jl. Raya Randegansari, Komplek Perumnas Kota Baru Blok 12 G/N-25, Desa Randegansari, Kecamatan Driyorejo, Kabupaten Gresik, Provinsi Jawa Timur",
  provinsi: "Jawa Timur",
  kota: "Gresik",
  landArea: 470,
  buildingArea: 0,
  certificateType: "SHGB",
  description:
  `- 2 menit dari SPBU Pertamina 54.611.34
- 4 menit dari RS Randegansari Husada
- 4 menit dari Sentraland Driyorejo Gresik
- 5 menit dari Citraland Driyorejo CBD
- 7 menit dari Gerbang Tol Driyorejo 3`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=13qE8_Ia9ybAfFkBcfint1-S9wC8USBJM"),
    getDriveImageUrl("https://drive.google.com/open?id=1bNFw9ZWkc49er5WJsFJxOfzvqU1_jzjf"),
    getDriveImageUrl("https://drive.google.com/open?id=13H20S_syZKIX3xCHWZENx9AaVM0ijPny"),
    getDriveImageUrl("https://drive.google.com/open?id=1-lrXe83vfkGBKB0HoAIi89cfzB3ti94C"),
    getDriveImageUrl("https://drive.google.com/open?id=1nzC4wNWO-te3y22X43QZhg8dn2thPx8d"),
  ],
  endPrice: 1600000000,
    tanggalLelang: "2026-12-10",
    batasWaktuLelang: "-",
    jamLelang: "11:00 WIB",
},
{
  id: "RLI_ELP_0305", // <-- SUGENG WIBOWO
  title: "AGUNAN LELANG HUNIAN NYAMAN DUA LANTAI",
  isHidden: true,
  type: "Rumah",
  location: "Jalan Parung Utama, Gang Yaspiar No. 66 RT. 02 RW. 12 (Kp. Parung Utama), Desa Bojong Kulur, Kec. Gunung Putri, Kab. Bogor, Provinsi Jawa Barat",
  provinsi: "Jawa Barat",
  kota: "Bogor",
  landArea: 215,
  buildingArea: 214,
  certificateType: "SHM",
  description:
  `- 7 menit dari Pasar Desa Bojong Kulur
- 13 menit dari RSUD Bantargebang
- 16 menit dari SMAN 21 Kota Bekasi
- 20 menit dari Ohana Waterpark
- 20 menit dari Pintu Tol Jatiasih`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1_BSPS9mbn-Zl2k6Rawk7OYoEaSm9d6r1"),
    getDriveImageUrl("https://drive.google.com/open?id=1JOLySQrh7GUw3fAPGEufIU3U5KmfV8J5"),
    getDriveImageUrl("https://drive.google.com/open?id=1AJzrbqxOBLxlDKy0UkwXdmvzg1RuJ3i5"),
    getDriveImageUrl("https://drive.google.com/open?id=1SUEBed2mw5QlNnvCeyfbDvbtL2"),
    getDriveImageUrl("https://drive.google.com/open?id=1sCQAjdYh7X1KWDWThV5tfzRy9LGNh0Uo"),
  ],
  endPrice: 1300700000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0304", // <-- ACHMAD JAENUDIN
  title: "SEGERA LELANG RUMAH DUA LANTAI",
  isHidden: true,
  type: "Rumah",
  location: "Cluster Jatiranggon Jalan Umar Maya (Assadiyah) No. 76, Kel. Jatiranggon, Kec. Jatisampurna, Kota Bekasi, Jawa Barat",
  provinsi: "Jawa Barat",
  kota: "Bekasi",
  landArea: 150,
  buildingArea: 155,
  certificateType: "SHM",
  description:
  `- 3 menit ke Superindo Ujung Aspal
- 4 menit ke RS Jati Sampurna
- 5 menit ke SPBU Pertamina 34.174.19
- 5 menit ke SD, SMP, SMA Labschool Cibubur
- 16 menit ke Trans Studio Mall Cibubur`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1hLBEr3QDCxze0a7e3GMZT8eKXA4vlyTz"),
    getDriveImageUrl("https://drive.google.com/open?id=1iqKsyW_bAf2YBrnFJOIpulAYJV2HnVD7"),
    getDriveImageUrl("https://drive.google.com/open?id=1j9qOFYYn25FQDjCNu3kDqkDJsWCAIuVp"),
    getDriveImageUrl("https://drive.google.com/open?id=1LI0L_jvEr_U6zt7JkMIl8zU6UC3rS9g8"),
    getDriveImageUrl("https://drive.google.com/open?id=1IDpK_amYZ0i07QXAEIEQUKluTf91yl9P"),
    getDriveImageUrl("https://drive.google.com/open?id=1Ijla_9D5YsE6ifhysA3MH2A5x3uMFi67"),
    getDriveImageUrl("https://drive.google.com/open?id=1H3eJqFgam1p02BsioQ53hjnLIBy_YDBV"),
  ],
  endPrice: 1287236535,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0303", // <-- PRAMONO
  title: "SEGERA LELANG HUNIAN NYAMAN DIDALAM PERUMAHAN",
  isHidden: true,
  type: "Rumah",
  location: "Perumahan M2 Cibubur Residence Blok F No. 7 Kel. Jatirangga, Kec. Jatisampurna, Kota Bekasi, Jawa Barat",
  provinsi: "Jawa Barat",
  kota: "Bekasi",
  landArea: 72,
  buildingArea: 81.6,
  certificateType: "SHM",
  description:
  `- 3 menit dari SMP Negeri 58 Kota Bekasi
- 4 menit dari Puskesmas Jatirangga
- 5 menit dari Kranggan Waterpark
- 6 menit dari Pasar Kranggan
- 15 menit dari Gerbang Tol Jatikaryare
- 13 menit dari Mall Cinere`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1wbQ2h3x5DhBOVf-zANGxq6_sNgWJ1qYQ"),
    getDriveImageUrl("https://drive.google.com/open?id=13O-hACIJcizJctkWU-RhkoOpvnPhK52l"),
    getDriveImageUrl("https://drive.google.com/open?id=1WERksc-NwEAmgT5jcUL5l787BIIVR7If"),
    getDriveImageUrl("https://drive.google.com/open?id=1EbLrTRA8Y6RUA1eyJ8MJaMiCwhub790I"),
    getDriveImageUrl("https://drive.google.com/open?id=1_vGnHrr-VDtiZJzuXrdDH2BuWpCTtKuJ"),
    getDriveImageUrl("https://drive.google.com/open?id=18iS6sj4YEihcFANrUeOA27CFzpz01voF"),
  ],
  endPrice: 753264000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0302", // <-- MUHAMMAD SULTHONUR RIDWAN
  title: "SEGERA LELANG RUMAH 2 LANTAI",
  isHidden: true,
  type: "Rumah",
  location: "Perumahan Southlake Residence Juanda Blok A3 No. 15, Desa Banjarkemuning, Kecamatan Sedati, Kabupaten Sidoarjo, Provinsi Jawa Timur",
  provinsi: "Jawa Timur",
  kota: "Sidoarjo",
  landArea: 82,
  buildingArea: 45,
  certificateType: "SHM",
  description:
  `- 5 menit dari TPI Kalanganyar
- 7 menit dari Gerbang Tol Juanda-Waru
- 11 menit dari Politeknik Pelayaran Surabaya
- 17 menit dari RSUD Eka Candrarini
- 26 menit dari Bandara Internasional Juanda`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1BwibjUAer2giIeWS5U01TAJ-_50uSRWN"),
    getDriveImageUrl("https://drive.google.com/open?id=1-eCmibzq78WhWZRIXJYfJp-mDzhP-POi"),
    getDriveImageUrl("https://drive.google.com/open?id=145Lemtbfz5MD-v03pFB7LuEzsrkxd6XR"),
    getDriveImageUrl("https://drive.google.com/open?id=1Z9RkEbn8LdWbgOi8Y7hZC1VxSSscN-lt"),
    getDriveImageUrl("https://drive.google.com/open?id=1OptzBbAPXvvNcXGE-_UcrqEBcBv4KLja"),
  ],
  endPrice: 697000000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0301", // <-- ELFIANA SOPHIAN
  title: "AGUNAN LELANG RUMAH MINIMALIS",
  isHidden: true,
  type: "Rumah",
  location: "Perumahan Taman Anggun Sejahtera 6 Blok A5 No. 28, Desa Suwaluh, Kecamatan Balongbendo, Kabupaten Sidoarjo, Provinsi Jawa Timur",
  provinsi: "Jawa Timur",
  kota: "Sidoarjo",
  landArea: 90,
  buildingArea: 62,
  certificateType: "SHM",
  description:
  `- 4 menit dari Polsek Balongbendo
- 4 menit dari Satria Eco Park
- 6 menit dari RS Umum Anwar Medika
- 7 menit dari Pasar Surungan
- 18 menit dari Gerbang Tol Lebani Gresik`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1IjXgBN5F_ZT5ovHENDNW0eRx2eCLhxBg"),
    getDriveImageUrl("https://drive.google.com/open?id=14oULRUUyhHPn4cKGXUO9qatIt72smvUP"),
    getDriveImageUrl("https://drive.google.com/open?id=133KK6Hgc5YAD9HV8h1CigUMpy6jM34Lb"),
  ],
  endPrice: 614000000,
    tanggalLelang: "2027-01-12",
    batasWaktuLelang: "-",
    jamLelang: "10:15 WIB",
},
{
  id: "RLI_ELP_0300", // <-- NOVIKA
  title: "AGUNAN LELANG RUMAH DUA LANTAI",
  isHidden: true,
  type: "Rumah",
  location: "Perumahan Kemang Verde Residence Blok A7 No. 10, Desa Kemang, Kec. Kemang, Kab. Bogor, Jawa Barat",
  provinsi: "Jawa Barat",
  kota: "Bogor",
  landArea: 60,
  buildingArea: 71.61,
  certificateType: "SHM",
  description:
  `- 3 menit dari Pasar Tohaga Kemang
- 4 menit dari Sekolah SD, SMP, SMK Negeri Kemang Bogor
- 6 menit dari Kantor desa & kecamatan Kemang
- 7 menit dari Rumah Sakit Sentosa
- 12 menit dari Gerbang Tol Kayumanis`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1kifCpiJ1wVWY8eskqiwM_EsTvm-kDgiT"),
    getDriveImageUrl("https://drive.google.com/open?id=1uyCXOjXJIqEz-4Jper2SXBxwVi6v_AvH"),
    getDriveImageUrl("https://drive.google.com/open?id=1TPH23YLPh716t5uP-euSWMCDuv52lVyW"),
    getDriveImageUrl("https://drive.google.com/open?id=1nhPGhOkmcT7q9DwUcScqI3Hgp_78545z"),
    getDriveImageUrl("https://drive.google.com/open?id=115RVW7YYk3KL-jJ7US8P3irpn40A9Xbn"),
    getDriveImageUrl("https://drive.google.com/open?id=1WAHscEC0-HEKoNUrpnfyEGfYdPXg89vW"),
    getDriveImageUrl("https://drive.google.com/open?id=1RqEbiejtdb3kqkvLb1oSYE8opf0iXWR7"),
    getDriveImageUrl("https://drive.google.com/open?id=1NDSakmRzAUcmGgEgy-0y1qYbelDOIhSp"),
  ],
  endPrice: 591600000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0299", // <-- IMAN TAUFIK
  title: "SEGERA LELANG RUMAH TINGGAL",
  isHidden: true,
  type: "Rumah",
  location: "Komplek Griya Candramas Blok IB No. 31, Desa Pepe, Kecamatan Sedati, Kabupaten Sidoarjo, Provinsi Jawa Timur",
  provinsi: "Jawa Timur",
  kota: "Sidoarjo",
  landArea: 90,
  buildingArea: 44,
  certificateType: "SHM",
  description:
  `- 3 menit dari Puskesmas Sedati
- 5 menit dari Taman Jalakaca
- 6 menit dari SMPN 1 Sedati
- 10 menit dari Bandara Internasional Juanda
- 11 menit dari Swiss-Belinn Airport Surabaya`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1JiffYPSMskPCCprFQ9XMNoWkj7HHyiQI"),
    getDriveImageUrl("https://drive.google.com/open?id=1JFotNmVAD-kUWvNj_EDnqkx30nFzSpIi"),
    getDriveImageUrl("https://drive.google.com/open?id=1pFRF9reVGjZhRe9iFVzgi0lt8z7pz9sL"),
    getDriveImageUrl("https://drive.google.com/open?id=1D0XWZgqZhK95k-quiGwB5TUflTQLU8Ve"),
    getDriveImageUrl("https://drive.google.com/open?id=1f38okRDn04F8jLH6Xf2ClVT8bIfqsqah"),
    getDriveImageUrl("https://drive.google.com/open?id=179vPL9BAQrBvVEwszTMkrH3TXXwwlsw_"),
  ],
  endPrice: 478000000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0298", // <-- HENING BIRU LANGIT
  title: "AGUNAN LELANG HUNIAN MINIMALIS",
  isHidden: true,
  type: "Rumah",
  location: "Perumahan Taman Anggun Sejahtera 5 Blok H-11 No. 22, Desa Bendotretek, Kecamatan Prambon Kabupaten Sidoarjo, Provinsi Jawa Timur",
  provinsi: "Jawa Timur",
  kota: "Sidoarjo",
  landArea: 91,
  buildingArea: 36,
  certificateType: "SHGB",
  description:
  `- 4 menit dari Balai Desa Bendotretek
- 4 menit dari Lapangan Gelora Bendotretek
- 4 menit dari MI Islamiyah Wonoplintahan
- 5 menit dari Pasar Temu
- 6 menit dari RSI Aminah`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=14lHwf7GPzjqL-45OVNWLgMO9cr9byvMe"),
    getDriveImageUrl("https://drive.google.com/open?id=14h-agH9dqGKoh2OhAfjG3NoCAzqroeNP"),
    getDriveImageUrl("https://drive.google.com/open?id=1DT1367oV16tEirDmmqBQsme7Y8TjajDN"),
    getDriveImageUrl("https://drive.google.com/open?id=1D_r9mKaKhL4goi2xSinXaGDCojQTcb0Q"),
  ],
  endPrice: 401000000,
    tanggalLelang: "2027-01-12",
    batasWaktuLelang: "-",
    jamLelang: "09:30 WIB",
},
{
  id: "RLI_ELP_0297", // <-- YOLANDA
  title: "AGUNAN LELANG HUNIAN 1 LANTAI",
  isHidden: true,
  type: "Rumah",
  location: "Perum. Citaville Parung Panjang, Jl. Citaville Selatan II Blok E-2 No. 58, Desa Jagabaya, Kec. Parung Panjang, Kab. Bogor, Provinsi Jawa Barat",
  provinsi: "Jawa Barat",
  kota: "Bogor",
  landArea: 60,
  buildingArea: 30,
  certificateType: "SHGB",
  description:
  `- 3 menit dari SMP Negeri 58 Kota Bekasi
- 5 menit dari SDN Ciomas 01
- 6 menit dari SPBU Pertamina 34-16312
- 7 menit dari Klinik HMS Medika
- 10 menit dari Taman Argejana
- 11 menit dari Lapangan Serdang`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1fM53TZ0XIr1vKcFe26wt62Rq-tDOE-mM"),
    getDriveImageUrl("https://drive.google.com/open?id=1MIZZsGQ4E0z0qfYk8ahk8ot1jbGRegN-"),
    getDriveImageUrl("https://drive.google.com/open?id=181xYO1wNzFJ_tI5WyE7hMCvt0Jy4wpmE"),
    getDriveImageUrl("https://drive.google.com/open?id=1ETm691tYVF-85e5DXXCQd7edGHQ7gNRW"),
    getDriveImageUrl("https://drive.google.com/open?id=1pKRuXplBjsO-W4WBOs4BXvgm8BQBN6ZU"),
    getDriveImageUrl("https://drive.google.com/open?id=1LTHoDScvUGmTKDjNNthFeJAZMMoKvXa1"),
  ],
  endPrice: 359280000,
    tanggalLelang: "2026-11-03",
    batasWaktuLelang: "-",
    jamLelang: "09:35 WIB",
},
{
  id: "RLI_ELP_0296", // <-- RIZKY NUR RAHMAN
  title: "SEGERA LELANG RUMAH 1 LANTAI",
  isHidden: true,
  type: "Rumah",
  location: "Perumahan Taman Anggun Sejahtera 5 Blok J-08 No. 10, Desa Bendotretek, Kecamatan Prambon, Kabupaten Sidoarjo, Provinsi Jawa Timur",
  provinsi: "Jawa Timur",
  kota: "Sidoarjo",
  landArea: 90,
  buildingArea: 36,
  certificateType: "SHGB",
  description:
  `- 4 menit dari Pasar Temu
- 5 menit dari Stasiun Kedinding
- 6 menit dari SDN Kedinding
- 12 menit dari RS Umum Al-Islam H.M Mawardi
- 13 menit dari Ramayana Krian Sidoarjo`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1-alVfn0BYvzbx-I1x07Ty16PRsuMXAng"),
    getDriveImageUrl("https://drive.google.com/open?id=19aaUZ09dNDLDDOv6k4KXdjgAXEflZnVI"),
    getDriveImageUrl("https://drive.google.com/open?id=1Z0M0mKxiinuh4lJzi2ojQBr8YtEl2ofp"),
    getDriveImageUrl("https://drive.google.com/open?id=1chKwxk4M8TpVt8S2Q9AXRqDDyQZ0rVX2"),
  ],
  endPrice: 343000000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0295", // <-- DIAN AYU SELVIANI
  title: "AGUNAN LELANG RUKO DUA LANTAI",
  isHidden: true,
  type: "Ruko",
  location: "Perumahan Pondok Nirwana Anggaswangi Blok B No. 11, Dusun Anggaswangi, Kec. Sukodono, Kab. Sidoarjo",
  provinsi: "Jawa Timur",
  kota: "Sidoarjo",
  landArea: 70,
  buildingArea: 100,
  certificateType: "SHGB",
  description:
  `- 1 menit dari Masjid Raudhatul Jannah
- 4 menit dari SMK 8 YKP Sidoarjo
- 6 menit dari RS Rahman Rahim
- 14 menit dari Lippo Plaza Sidoarjo
- 13 menit dari Aston Sidoarjo City Hotel & Conference Center`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=10QvpaOTFu9dJJ341FrJDYg3z9lTUWgZe"),
    getDriveImageUrl("https://drive.google.com/open?id=1BgURGnJ4RyryQcXO6zwqZkt_-RzGrQON"),
    getDriveImageUrl("https://drive.google.com/open?id=154u5qXi5e-uKxBh5exhkXtdzH7vQtIEm"),
  ],
  endPrice: 342000000,
    tanggalLelang: "2026-11-18",
    batasWaktuLelang: "-",
    jamLelang: "10:00 WIB",
},
{
  id: "RLI_ELP_0294", // <-- IRFAN
  title: "AGUNAN LELANG HUNIAN MINIMALIS",
  isHidden: true,
  type: "Rumah",
  location: "Perumahan Permata Cileungsi Blok B No. 03, Desa Mampir, Kec. Cileungsi, Kab. Bogor, Prov. Jawa Barat",
  provinsi: "Jawa Barat",
  kota: "Bogor",
  landArea: 60,
  buildingArea: 36,
  certificateType: "SHGB",
  description:
  `- 3 menit dari SMP Cikal Cendekia
- 5 menit dari Pasar Gandoang
- 10 menit dari Water Kingdom Mekarsari
- 12 menit dari RS Hermina Mekarsari
- 25 menit dari Gerbang Tol Nagorog`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1oaPBcJo5j7fL_YqUU-rN9idpGe1kJ9RB"),
    getDriveImageUrl("https://drive.google.com/open?id=1eXHfNFk2F2wniK1L06G2Y5Qo0hPt9mSg"),
    getDriveImageUrl("https://drive.google.com/open?id=1T-iB7HHMqJ5ViFg_OEWyaDwJVsACwq-h"),
    getDriveImageUrl("https://drive.google.com/open?id=1gGD-1-p3k_v98DwmVmf-Ij5C-GV2oRX-"),
  ],
  endPrice: 317160000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0293", // <-- TUYISMUN
  title: "AGUNAN LELANG RUMAH TINGGAL",
  isHidden: true,
  type: "Rumah",
  location: "Perumahan Mulya Asri 1, Blok C.5 No. 1A, Desa Sukamulya, Kecamatan Cikupa, Kabupaten Tangerang, Propinsi Banten",
  provinsi: "Banten",
  kota: "Tangerang",
  landArea: 58,
  buildingArea: 30.5,
  certificateType: "SHM",
  description:
  `- 7 menit dari Metro Hospitals Cikupa
- 19 menit dari Gerbang Tol Cikupa
- 3 menit dari Perum Mediterania Residence 2
- 10 menit dari Kawasan Citra Raya
- 9 menit dari BIZLINK Citra Raya`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1hXBjycVqat-G_HiCo2YHg8SqmR4JA-yE"),
    getDriveImageUrl("https://drive.google.com/open?id=1MIbx-_YOecqs-JGYLUWJHlwBV0eAhIVg"),
    getDriveImageUrl("https://drive.google.com/open?id=1yrchSyJxYElkbVFgzFH9y5UaSlOL1ZU2"),
    getDriveImageUrl("https://drive.google.com/open?id=19K3kVkS7F5FoObqqyeMdDzGooSZzY9Gi"),
    getDriveImageUrl("https://drive.google.com/open?id=1EGhmsACQHROfTpZnw0pMEw3l5U5HfNCW"),
    getDriveImageUrl("https://drive.google.com/open?id=1_R4zbVePGPlN6pvj8nvzkyInbBgdn5YZ"),
  ],
  endPrice: 132000000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
  {
  id: "RLI_ELP_0292", // <-- PT. ALAM PRATAMA MANDIRI (Tanah Hamparan)
  title: "AGUNAN LELANG TANAH HAMPARAN",
  isHidden: true,
  type: "Tanah",
  location: "Jalan Setia Budi, Kelurahan Ngesrep, Kecamatan Banyumanik, Kota Semarang, Provinsi Jawa Tengah",
  provinsi: "Jawa Tengah",
  kota: "Semarang",
  landArea: 8860,
  buildingArea: 0,
  certificateType: "SHM",
  description:
  `- 2 menit dari Hotel Bukit Permai
- 4 menit dari Pasar Jatingaleh
- 7 menit dari Stadium Jatidiri
- 8 menit dari SPBU Gombel
- 11 menit dari UNTAG Semarang`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1WY0QCSzUwXxm7pO4xZxrvHNhuoCcsBM0"),
    getDriveImageUrl("https://drive.google.com/open?id=195nnSZoM9Ww1OLQ5TOHWrcdkK6hPxgl0"),
    getDriveImageUrl("https://drive.google.com/open?id=1Oe3zatE9I8Q-918VwAaaxCKEA6sW1gUu"),
  ],
  endPrice: 92060000000,
    tanggalLelang: "2026-11-24",
    batasWaktuLelang: "-",
    jamLelang: "10:00 WIB",
},
{
  id: "RLI_ELP_0291", // <-- PT. BANGUN MITRA SEJAHTERA (Restoran & Pemancingan)
  title: "AGUNAN LELANG RESTORAN & PEMANCINGAN",
  isHidden: true,
  type: "Komersial",
  location: "Jl. Raya Serang-Cilegon, RT.001/001, Desa Serdang, Kec. Kramatwatu, Kab. Serang, Prov. Banten",
  provinsi: "Banten",
  kota: "Serang",
  landArea: 13326,
  buildingArea: 2147,
  certificateType: "SHM",
  description:
  `- 2 menit dari RS Permata Serdang
- 2 menit dari Perum Citra Garden BMW
- 7 menit dari PCI Cilegon
- 8 menit dari Terminal Seruni Cilegon
- 8 menit dari Gerbang Tol Cilegon Timur`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1-K36BWcOXtXHTmwJcMg8iQ5F6nQePEST"),
    getDriveImageUrl("https://drive.google.com/open?id=1hGA6R4EdkgkEeOB-VMlLCdROnvZGtuoH"),
    getDriveImageUrl("https://drive.google.com/open?id=18vyhS8Mfz6292L9-2j35oHDoRA9xoGRO"),
    getDriveImageUrl("https://drive.google.com/open?id=1AvZy43SJZF-F3UgfGKhVLjM1cJITDWaW"),
    getDriveImageUrl("https://drive.google.com/open?id=1HClXJ4rBDRZmryrYfuFQt2iUv2sFA4PL"),
    getDriveImageUrl("https://drive.google.com/open?id=1Zyq97GQaUORSNGy6iSk1K3gF6vZDCwHe"),
    getDriveImageUrl("https://drive.google.com/open?id=1bulW8JXL7XSheumQ-6b08uZNxJCbemNS"),
    getDriveImageUrl("https://drive.google.com/open?id=1I8S_N4629NFSxz00QwUQadjyHOYHJCMT"),
    getDriveImageUrl("https://drive.google.com/open?id=1clYcEExHX5WbFUtCynRWHPcHcwB4fBxm"),
    getDriveImageUrl("https://drive.google.com/open?id=1i9j13uwxNRn_BDPnmUBGoYCCu6PjiYyB"),
  ],
  endPrice: 13950000000,
    tanggalLelang: "2027-01-21",
    batasWaktuLelang: "-",
    jamLelang: "10:00 WIB",
},
{
  id: "RLI_ELP_0290", // <-- PT. ALAM PRATAMA MANDIRI (Tanah Pekarangan)
  title: "AGUNAN LELANG TANAH PEKARANGAN",
  isHidden: true,
  type: "Tanah",
  location: "Jalan Tanah Putih II, Kelurahan Ngesrep, Kecamatan Banyumanik, Kota Semarang, Provinsi Jawa Tengah",
  provinsi: "Jawa Tengah",
  kota: "Semarang",
  landArea: 1607,
  buildingArea: 0,
  certificateType: "SHM & SHGB",
  description:
  `- 2 menit dari Hotel Bukit Permai
- 4 menit dari Pasar Jatingaleh
- 7 menit dari Stadium Jatidiri
- 8 menit dari SPBU Gombel
- 11 menit dari UNTAG Semarang`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1h5DHEUmf7cWD_truFbSzkxLMUEDH4c0f"),
    getDriveImageUrl("https://drive.google.com/open?id=16nrD9qNqwPEhJXpwp_dqZe4kVITjqx09"),
    getDriveImageUrl("https://drive.google.com/open?id=118vkUNRNb3rAG86PwYZ17OX654XA5iZt"),
  ],
  endPrice: 12996000000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0289", // <-- PT. QUALITA CHEMICALS
  title: "AGUNAN LELANG RUMAH TINGGAL ASRI",
  isHidden: true,
  type: "Rumah",
  location: "Jl. Ceger Residence, Perumahan Ceger Residence Kav. 07, Kel. Ceger, Kec. Cipayung, Kota Jakarta Timur",
  provinsi: "DKI Jakarta",
  kota: "Jakarta Timur",
  landArea: 1042,
  buildingArea: 477,
  certificateType: "SHM",
  description:
  `- 1 menit dari Kantor Kelurahan Ceger
- 4 menit dari GOR Ceger
- 6 menit dari Rumah Sakit Adhyaksa
- 8 menit dari Taman Mini Indonesia Indah
- 11 menit dari Gerbang Tol Pasar Rebo`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1CnGq4Buggny-V1S7znCuthdpI0t7hbyQ"),
    getDriveImageUrl("https://drive.google.com/open?id=1IW4TRzAocgIsrCxDtlVKolEFf6kSvaDY"),
    getDriveImageUrl("https://drive.google.com/open?id=1OvsWE21vwePsMO5keZH1HdSVCi0LzJX-"),
    getDriveImageUrl("https://drive.google.com/open?id=1fzY93JUNMr08iLnc7P_PJfwZtfjM4Ue-"),
    getDriveImageUrl("https://drive.google.com/open?id=13S2KXLEEiJRL-RsoIFMhaWclHQOIghPH"),
    getDriveImageUrl("https://drive.google.com/open?id=1dYR9ekD0eezd6zXXLLozSPL4eEWAaqZo"),
    getDriveImageUrl("https://drive.google.com/open?id=1oXzXbcvbGcMuLzDdX0bdzohSBPtvL7yy"),
    getDriveImageUrl("https://drive.google.com/open?id=1XETXguQFHhd9YzjbhAdzNFHEG1J9WV2Y"),
  ],
  endPrice: 5321000000,
    tanggalLelang: "2026-12-16",
    batasWaktuLelang: "-",
    jamLelang: "14:15 WIB",
},
{
  id: "RLI_ELP_0288", // <-- PT. HASHIMA WIRA BERSAUDARA (Dua Bidang Tanah Kosong)
  title: "AGUNAN LELANG DUA BIDANG TANAH KOSONG",
  isHidden: true,
  type: "Tanah",
  location: "Komplek Ruko Panorama Condet, Jl. Raya Condet No. 26 RT. 001 /RW. 001, Kel. Gedong (d/h Kampung Gedong), Kec. Pasar Rebo, Kota Jakarta Timur, Prov. DKI Jakarta",
  provinsi: "DKI Jakarta",
  kota: "Jakarta Timur",
  landArea: 611,
  buildingArea: 0,
  certificateType: "SHM",
  description:
  `- 3 menit dari RSUD Pasar Rebo
- 3 menit dari Kampus Unindra
- 8 menit dari Aeon Mall Tanjung Barat
- 7 menit dari Gerbang Tol Gedong
- 8 menit dari Terminal Pasar Rebo`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1M8LfxTt5Lxi2aX40T1v0GDmg7V5duiKi"),
    getDriveImageUrl("https://drive.google.com/open?id=12TkHsInMQ9PGcpSuJ0D4KrSmlvzAD2Ch"),
    getDriveImageUrl("https://drive.google.com/open?id=1bh9PbNnS-sItofUJCw7CQZE93EmtCyWY"),
  ],
  endPrice: 2197000000,
    tanggalLelang: "2026-11-11",
    batasWaktuLelang: "-",
    jamLelang: "14:00 WIB",
},
{
  id: "RLI_ELP_0287", // <-- PT. HASHIMA WIRA BERSAUDARA (Dua Unit Ruko)
  title: "AGUNAN LELANG DUA UNIT RUKO (TIGA LANTAI)",
  isHidden: true,
  type: "Ruko",
  location: "Komplek Ruko Panorama Condet Blok B No. 3 & 4, Jl. Raya Condet RT. 001/RW. 001, Kel. Gedong (d/h Kampung Gedong), Kec. Pasar Rebo, Kota Jakarta Timur, Prov. DKI Jakarta",
  provinsi: "DKI Jakarta",
  kota: "Jakarta Timur",
  landArea: 218,
  buildingArea: 390,
  certificateType: "SHM",
  description:
  `- 4 menit dari RSUD Pasar Rebo
- 6 menit dari Kampus Unindra
- 6 menit dari Aeon Mall Tanjung Barat
- 7 menit dari Gerbang Tol Gedong
- 7 menit dari Terminal Pasar Rebo`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1J8D7LdCdQz9CWp9BOVSao8Qhd9MzOwnV"),
    getDriveImageUrl("https://drive.google.com/open?id=1l38EiFNNPMfUnYUTsfJkNLTsWKKZIxzw"),
    getDriveImageUrl("https://drive.google.com/open?id=12FAZxKiBSvNQ76BZe3GnxrcMH8la0aoP"),
    getDriveImageUrl("https://drive.google.com/open?id=1KCQK8WRUJ6AVXz1Z_HqytyYUFEYxXbzh"),
    getDriveImageUrl("https://drive.google.com/open?id=1d9L-lnbsxwBG6ocmC34748K6eBQLPvF4"),
    getDriveImageUrl("https://drive.google.com/open?id=1x1gYA_RDDN3-IuAg1QJyCQan_lTwe2u7"),
    getDriveImageUrl("https://drive.google.com/open?id=1rinEjHDZzqbV5RMMMT6QbKeFL8Qtw3_U"),
    getDriveImageUrl("https://drive.google.com/open?id=1VSzYvYR4m722zvvxL-ep44yunYSaJnQR"),
    getDriveImageUrl("https://drive.google.com/open?id=1iFaB3UtYHN0yxaVQuaTmM6kehi2LjU8E"),
  ],
  endPrice: 2192000000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0286", // <-- LUTFI ADI PUTRA
  title: "AGUNAN LELANG RUMAH CLUSTER (HOOK)",
  isHidden: true,
  type: "Rumah",
  location: "Perumahan Paradise Resort Cluster The Bay Blok C 9 No. 18A Kelurahan Bambu Apus, Kecamatan Pamulang, Kota Tangerang Selatan, Provinsi Banten",
  provinsi: "Banten",
  kota: "Tangerang Selatan",
  landArea: 113,
  buildingArea: 72,
  certificateType: "SHM",
  description:
  `- 3 menit dari Rumah Sakit Buah Hati Ciputat
- 8 menit dari Pasar Ciputat
- 13 menit dari Stasiun Sudimara
- 16 menit dari Bintaro jaya Xchange Mall
- 17 menit dari gerbang tol Pondok Aren`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1MYzmjqmK8U24Ae-7mPr_Y-3A0RrIgUDr"),
    getDriveImageUrl("https://drive.google.com/open?id=1pOq_Pq8I9oAFCwfLUUfnUMWj_1UMOXGa"),
    getDriveImageUrl("https://drive.google.com/open?id=1NhmrihY85zbSMweDN2DGoUZlX2H_ExLF"),
    getDriveImageUrl("https://drive.google.com/open?id=1x4LRIsG5gnCYBhIrNZdNwENt9HqtJZLV"),
    getDriveImageUrl("https://drive.google.com/open?id=1nECMKNe3cj4POhKtyBmqEXeEzuMd4L51"),
    getDriveImageUrl("https://drive.google.com/open?id=1e4dQawZHe_J4pFjLnlcuU894YKoFh6iu"),
    getDriveImageUrl("https://drive.google.com/open?id=1MK5a7RvgrXd6_JcUDHxr4HqSuFd7xqi0"),
    getDriveImageUrl("https://drive.google.com/open?id=1Q57Wqg7PGGls0wiese-pG7ZiDTUXB3k2"),
    getDriveImageUrl("https://drive.google.com/open?id=1VU-Awd6BIivPkKw6bWZiLSd5NVHBkk9_"),
    getDriveImageUrl("https://drive.google.com/open?id=1QgevY41sF6R8_Nglmw-YEE1AwT-17kx0"),
  ],
  endPrice: 2360347000,
    tanggalLelang: "2026-12-16",
    batasWaktuLelang: "-",
    jamLelang: "11:00 WIB",
},
{
  id: "RLI_ELP_0285", // <-- CV. GENESIS PLUS (Ruko Strategis)
  title: "AGUNAN LELANG RUKO STRATEGIS",
  isHidden: true,
  type: "Ruko",
  location: "Komplek Ruko Taman Holis Indah Blok D No. 21, Kel. Cigowendah kidul, Kec. Bandung Kulon, Kota Bandung, Prov Jawa Barat",
  provinsi: "Jawa Barat",
  kota: "Bandung",
  landArea: 100,
  buildingArea: 185,
  certificateType: "SHM",
  description:
  `- 3 menit dari MTSN 1 Kota Bandung
- 4 menit dari Pasar Kain Cigondewah
- 7 menit dari Gerbang Tol Pasir Koja
- 9 menit dari Yogya Sumbersari Junction
- 13 menit dari Santosa Hospital Bandung`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1zNbm_-zJIt8ykp4UTeUCGrADucBCA4BB"),
    getDriveImageUrl("https://drive.google.com/open?id=1d5OEYgd9q27V-5-EO_aXbY3WU2WrVNJZ"),
    getDriveImageUrl("https://drive.google.com/open?id=1W6f1sO5PNlf9t-goKJTRC6yzkUaBsuZe"),
    getDriveImageUrl("https://drive.google.com/open?id=1x00YCOU86ML8KsQDxBlXB1VMyK2HzOHE"),
    getDriveImageUrl("https://drive.google.com/open?id=10dBOcM2ChbG1zUQEqJPhCw8l4nsjb4aU"),
    getDriveImageUrl("https://drive.google.com/open?id=17c8QTTOnRkQHlC5altEZdPsbIqG1R2PY"),
    getDriveImageUrl("https://drive.google.com/open?id=1g67i-7WDO8WPpxUoutda3RtYnPlFjHXK"),
    getDriveImageUrl("https://drive.google.com/open?id=1u0kQE0l56XXDCa8biFHdiOwTsk1UpTGB"),
    getDriveImageUrl("https://drive.google.com/open?id=17Od4ra-S6Be0e6QIyGskHMHktvR2sjz_"),
    getDriveImageUrl("https://drive.google.com/open?id=1DDlZnt34b0EOU5n7oYMl_gGwns4n6AJz"),
  ],
  endPrice: 1400000000,
    tanggalLelang: "2026-11-09",
    batasWaktuLelang: "-",
    jamLelang: "11:15 WIB",
},
{
  id: "RLI_ELP_0284", // <-- CV. CHANDRA DWI INTERNUSA
  title: "AGUNAN LELANG BANGUNAN RUMAH KOST",
  isHidden: true,
  type: "Rumah",
  location: "Perumahan Galuh Mas Cluster Columbus Residence (Rukos) Blok XII-C No. B-11, Desa Sukaharja, Kec. Teluk Jambe Timur, Kab. Karawang, Provinsi Jawa Barat",
  provinsi: "Jawa Barat",
  kota: "Karawang",
  landArea: 97,
  buildingArea: 148,
  certificateType: "SHGB",
  description:
  `- 4 menit dari RSUD Karawang
- 5 menit dari KCP Mall
- 5 menit dari Alun-Alun Kota Karawang
- 9 menit dari Stasiun Karawang
- 14 menit dari Gerbang Tol Karawang Barat`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1pLKUHKfPsrOnBb12mZ90l9Nv1wboRQS-"),
    getDriveImageUrl("https://drive.google.com/open?id=1wdysUCVDflpHHXETc0oOUuN5mJJzPMsE"),
    getDriveImageUrl("https://drive.google.com/open?id=1ULdR_0rLQl6QDDT5Bhvqs3wd-o3qTnB3"),
    getDriveImageUrl("https://drive.google.com/open?id=1jyVwaijTJUXKw7NBL2xYmRxwcN5Rjctj"),
    getDriveImageUrl("https://drive.google.com/open?id=15b1lQ2_MzA4R3EY9DqWExXd56mXp7lUr"),
    getDriveImageUrl("https://drive.google.com/open?id=1SIPpCT_mTO6lJEHPsQUyKdXSex06xTzf"),
    getDriveImageUrl("https://drive.google.com/open?id=1_2F0mxHb4CeS9MCbGdjK18_ss7vwZWTO"),
    getDriveImageUrl("https://drive.google.com/open?id=1xPEuMdTT6g3U5EvO6yeIIGxVKC4SJeib"),
    getDriveImageUrl("https://drive.google.com/open?id=1TsoBmCaDvlIPV0lup94f_dVFwPeGmB0J"),
  ],
  endPrice: 1185000000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0283", // <-- CV. GENESIS PLUS (Rumah Dua Lantai)
  title: "AGUNAN LELANG RUMAH DUA LANTAI STRATEGIS",
  isHidden: true,
  type: "Rumah",
  location: "Jalan Kurdi Timur III No. 40, Kel. Pelindung Hewan, Kec. Astanaanyar, Kota Bandung, Prov Jawa Barat",
  provinsi: "Jawa Barat",
  kota: "Bandung",
  landArea: 173,
  buildingArea: 153,
  certificateType: "SHM",
  description:
  `- 7 menit dari Monumen Bandung Lautan Api
- 9 menit dari Pasar Leuwi Panjang
- 10 menit dari Alun Alun Kota Bandung
- 11 menit dari Rumah Sakit Immanuel Bandung
- 16 menit dari Stasiun Bandung`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1OaCBuV5YvRZ66H5ib7wWYb55wnlFzzzE"),
    getDriveImageUrl("https://drive.google.com/open?id=1MW8bz14E3G2bD9bixYkZNhHSFx1EYayC"),
    getDriveImageUrl("https://drive.google.com/open?id=1vzcKFOAGp4Z2M65wGC5yk2PN_pYraYJi"),
    getDriveImageUrl("https://drive.google.com/open?id=1yt05FZ_hUPcBVorYOLF9WdJLjUd9tNBx"),
  ],
  endPrice: 1360000000,
    tanggalLelang: "2026-11-09",
    batasWaktuLelang: "-",
    jamLelang: "11:15 WIB",
},
{
  id: "RLI_ELP_0282", // <-- MIKHAEL PERLINDUNGEN MUNTHE
  title: "AGUNAN LELANG HUNIAN NYAMAN CLUSTER",
  isHidden: true,
  type: "Rumah",
  location: "Perumahan Modernland, Cluster Nirwana, Jalan Nirwana 4, Blok NRF No. 1, Kelurahan Cipete, Kecamatan Pinang, Kota Tangerang, Provinsi Banten",
  provinsi: "Banten",
  kota: "Tangerang",
  landArea: 159,
  buildingArea: 194,
  certificateType: "SHM",
  description:
  `- 6 menit dari Pasar Modern Banjar Wijaya
- 7 menit dari Gerbang Tol Pinang
- 10 menit dari Rumah Sakit EMC Tangerang
- 12 menit dari SMAN 1 Tangerang
- 15 menit dari Tangerang City Mall`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1arTUVVWZYIr-COtGGLESD_QOZUgNrQLd"),
    getDriveImageUrl("https://drive.google.com/open?id=1yWB2eTbSxDgpFgdYq078wJiVC5DMyiU1"),
    getDriveImageUrl("https://drive.google.com/open?id=1409eKiU7bx9vVYG-wYVfmU6oNmswIm7Q"),
    getDriveImageUrl("https://drive.google.com/open?id=1BRz9Gvrx7D5ruxlDvscS2V32rJ9Hqkmu"),
    getDriveImageUrl("https://drive.google.com/open?id=11dOhHBCBz81V7Z_h8ed8oy2pE0-sC7d0"),
    getDriveImageUrl("https://drive.google.com/open?id=1owgT-WeIFjKg9A1c-o0FxHe7gK5Sundh"),
    getDriveImageUrl("https://drive.google.com/open?id=1ES8JMpaweg_nIASE9Aih8vO2tlHDBRNB"),
  ],
  endPrice: 1383900000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0281", // <-- USWATUN HASANAH
  title: "SEGERA LELANG RUMAH TINGGAL",
  isHidden: true,
  type: "Rumah",
  location: "Jalan Sawo Buntu No. 4 RT. 03 RW. 07, Kelurahan Krukut, Kecamatan Limo, Kota Depok, Provinsi Jawa Barat",
  provinsi: "Jawa Barat",
  kota: "Depok",
  landArea: 208,
  buildingArea: 96,
  certificateType: "SHM",
  description:
  `- 7 menit dari Gerbang Tol Brigif Gandul
- 7 menit dari Pasar Segar Cinere
- 11 menit dari UPN Veteran Jakarta
- 11 menit dari Stasiun Tanjung Barat
- 15 menit dari RS Puri Cinere`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1PnYeBXLaTHNJeR02KzSmSnWir6CaRHYW"),
    getDriveImageUrl("https://drive.google.com/open?id=1_VH44-TnTTJyMEvjKqQXOfveEQz6Y57o"),
    getDriveImageUrl("https://drive.google.com/open?id=1zkDiXtCqJqLhb6bcbXVoADPTZH9498Ng"),
    getDriveImageUrl("https://drive.google.com/open?id=1WCzchnAAuxnYQBIECEoU7aR3rK6wP4cI"),
    getDriveImageUrl("https://drive.google.com/open?id=1v7W_sVGhJWa2L5mHExisEHqsnjagGgSl"),
    getDriveImageUrl("https://drive.google.com/open?id=1XTqagODbWD8pbRRPiuCujhgpnhOTeasX"),
    getDriveImageUrl("https://drive.google.com/open?id=1zmiMckADgpu-vWtcQTi3uFtzcUl31dqk"),
    getDriveImageUrl("https://drive.google.com/open?id=1ubeZJxNIG_9pXEl2dVlgfXO_HYKmIb2X"),
  ],
  endPrice: 1076500000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0280", // <-- LUCKY ANDHINI
  title: "SEGERA LELANG RUMAH CLUSTER MINIMALIS",
  isHidden: true,
  type: "Rumah",
  location: "Perumahan Serpong Natura City Cluster Cattleya Blok NC-12 No. 59, Desa Pengasinan, Kec. Gunung Putri, Kabupaten Bogor, Provinsi Jawa Barat",
  provinsi: "Jawa Barat",
  kota: "Bogor",
  landArea: 84,
  buildingArea: 39,
  certificateType: "SHGB",
  description:
  `- 2 menit dari Club House Serpong Natura City
- 6 menit dari Sekolah Lilin Terang Bangsa
- 10 menit dari RS Pena 98
- 12 menit dari Kolam Renang Telaga Sindur
- 25 menit dari Pintu Masuk Tol Serpong - Balaraja`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=10Mu3S1qVmEujaK36hdiPY1abz1XOjqSK"),
    getDriveImageUrl("https://drive.google.com/open?id=1Ml06IqkEVKBSuubJx77j3xC-gVYxVPqu"),
    getDriveImageUrl("https://drive.google.com/open?id=1HF92iKqpQhA8PHf7f-UK2xfvpWLRDebP"),
    getDriveImageUrl("https://drive.google.com/open?id=1lmv4n3o7-9_-pesBB1xV0prPQF8MDbwY"),
    getDriveImageUrl("https://drive.google.com/open?id=18rHHa8PyK4HJM5IKNvA2J5QTb48x4Adq"),
    getDriveImageUrl("https://drive.google.com/open?id=1u1iDtv-f-2OQspJyVwIp4k-_gQ0Ra3KV"),
    getDriveImageUrl("https://drive.google.com/open?id=1klaAH7FNIbeyWxZAEnbihm0QwtJ5zqYy"),
    getDriveImageUrl("https://drive.google.com/open?id=1mXHvi-dDUXIcs7saJXxNSnsHWKaFsv7k"),
  ],
  endPrice: 780330000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0270", // <-- YULY RAHMAWATI
  title: "SEGERA LELANG RUMAH NYAMAN KOTA BEKASI",
  isHidden: true,
  type: "Rumah",
  location: "Perumahan Taman Narogong Indah Jalan Bojong Molek III Blok F21 No. 9 RT. 004 RW. 014, Kel. Bojong Rawalumbu, Kec. Rawalumbu, Kota Bekasi",
  provinsi: "Jawa Barat",
  kota: "Bekasi",
  landArea: 117,
  buildingArea: 90,
  certificateType: "SHM",
  description:
  `- 6 menit dari SMKN 8 Kota Bekasi
- 6 menit dari Rumah Sakit Rawalumbu
- 6 menit dari Kantor Kelurahan Bojong Rawalumbu
- 7 menit dari Kolam renang Tirta Mustika
- 12 menit dari Gerbang Tol Bekasi Timur`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1y4DHXwbV9QhzFs_g0b1TGN5RS1Ofn6TI"),
    getDriveImageUrl("https://drive.google.com/open?id=14n4KLnClm3EYWhRSGDJgmOXPPsMdH_-r"),
    getDriveImageUrl("https://drive.google.com/open?id=1ldcuIYMe_f-xsY02MPAEzb6XANH1ULW6"),
    getDriveImageUrl("https://drive.google.com/open?id=1wxiUZV6uS7OGMYQzw5fEcGW4FGFaoLPY"),
    getDriveImageUrl("https://drive.google.com/open?id=1vvKTGSNtA2xZH2BNDaZDSupaO-4QnXYC"),
    getDriveImageUrl("https://drive.google.com/open?id=1M9l2n6Mu2tms_N6XC7sUvgDUaxGAEOCM"),
    getDriveImageUrl("https://drive.google.com/open?id=1CSEkgjmEwBtlsVLEue-IO39hsyxzpiBO"),
    getDriveImageUrl("https://drive.google.com/open?id=1pExvTnalz5B-yTJ5azo63KN9DDs_1nvL"),
    getDriveImageUrl("https://drive.google.com/open?id=1g9k7MFQbeCfVb8m-xD-4YWlNEjbok8cf"),
    getDriveImageUrl("https://drive.google.com/open?id=1AMfh_VOzn9RCtzQy62bBWqzxcmue7ijj"),
  ],
  endPrice: 681966500,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0269", // <-- PT. BANGUN MITRA SEJAHTERA (Dua Bidang Tanah Kosong)
  title: "AGUNAN LELANG DUA BIDANG TANAH KOSONG",
  isHidden: true,
  type: "Tanah",
  location: "Jl. Perjuangan II RT. 001 RW. 05, Kel. Drangong, Kec. Taktakan, Kota Serang, Provinsi Banten",
  provinsi: "Banten",
  kota: "Serang",
  landArea: 1365,
  buildingArea: 0,
  certificateType: "SHM",
  description:
  `- 3 menit dari Balai Baladika Kopassus
- 3 menit dari Universitas Serang
- 6 menit dari Perumahan Taman Alam Lestari
- 6 menit dari Exit Tol Serang Barat
- 9 menit dari RS Kurnia`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=123chOU5eaZ59R5hzXpd2x4Wb3-M35HeG"),
    getDriveImageUrl("https://drive.google.com/open?id=1pS6DLJolQn99_rkuwCJUHiRHKZy96lIj"),
    getDriveImageUrl("https://drive.google.com/open?id=1CjV3dtI6zev-c_nKNd4yW9cXTEMx8cPK"),
    getDriveImageUrl("https://drive.google.com/open?id=1yrnpnKcZmzyABK6fpc4GlHoDqIcXSyOc"),
    getDriveImageUrl("https://drive.google.com/open?id=10lsjwc5Je50fxYk1WQqBFECxfdtLvFfI"),
    getDriveImageUrl("https://drive.google.com/open?id=1woy4pQC-fbIw-f1iEtWj7FgOuzKEZt1Z"),
    getDriveImageUrl("https://drive.google.com/open?id=1pBuaL0l-2gZy2UN3yWwy8FCEBpR0wbp_"),
  ],
  endPrice: 401000000,
    tanggalLelang: "2027-01-21",
    batasWaktuLelang: "-",
    jamLelang: "10:00 WIB",
},
{
  id: "RLI_ELP_0268", // <-- PT. BANGUN MITRA SEJAHTERA (Bangunan Rumah Tinggal)
  title: "AGUNAN LELANG BANGUNAN RUMAH TINGGAL",
  isHidden: true,
  type: "Rumah",
  location: "Jl. Sunan Kudus I Gang KH. Tohir I, Kel. Samangraya, Kec. Citangkil, Kota Cilegon, Provinsi Banten",
  provinsi: "Banten",
  kota: "Cilegon",
  landArea: 910,
  buildingArea: 167,
  certificateType: "SHM",
  description:
  `- 2 menit dari SDN Samangraya 1
- 3 menit dari Alun Alun Kota Cilegon
- 5 menit dari Stasiun Krenceng
- 11 menit dari Transmart Cilegon
- 13 menit dari Kawasan Krakatau Industrial Estate`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1y1hrSlmKLdpYTW4JgEcZre9DD4FKPnrr"),
    getDriveImageUrl("https://drive.google.com/open?id=186zZyq4jF6NmwRIaH9x2WJ0gv3Sg2cBk"),
    getDriveImageUrl("https://drive.google.com/open?id=1DyFXiQGnRMI5KIT6N5g8R-hTXJwMnKuo"),
    getDriveImageUrl("https://drive.google.com/open?id=17WxqAFD3kySlFkDAunkkmwFEr0MCQi5O"),
    getDriveImageUrl("https://drive.google.com/open?id=1eub-t9Yp8IUx30aOaUHDf3AL_VgWqXXt"),
    getDriveImageUrl("https://drive.google.com/open?id=1JPASU1fQ1y8RJbBBG9DwWc5dMAyFYL0z"),
    getDriveImageUrl("https://drive.google.com/open?id=1guxUfbdoInnjEe1CxSbox4896Geaad7j"),
  ],
  endPrice: 158000000,
    tanggalLelang: "2027-01-21",
    batasWaktuLelang: "-",
    jamLelang: "10:00 WIB",
},
{
  id: "RLI_ELP_0267", // <-- KRISNO CAHYADI
  title: "AGUNAN LELANG RUMAH TINGGAL",
  isHidden: true,
  type: "Rumah",
  location: "Perumahan Sonas Badean Raya Blok C-65, Desa Badean, Kecamatan Blimbingsari, Kabupaten Banyuwangi, Provinsi Jawa Timur",
  provinsi: "Jawa Timur",
  kota: "Banyuwangi",
  landArea: 60,
  buildingArea: 30,
  certificateType: "SHGB",
  description:
  `- 4 menit dari Asrama Militer Yonif Raider 515 Baru
- 5 menit dari Puskesmas Badean
- 11 menit dari Pasar Rogojampi
- 14 menit dari Bandara Banyuwangi
- 16 menit dari Wisata Pancoran Waterpark`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1B8TpnaUlx061wNf8FuqIOxsBhCkqM1w1"),
    getDriveImageUrl("https://drive.google.com/open?id=16wReyFUm4Ty5Xa8kxJpLLzhdwYXmtnTF"),
    getDriveImageUrl("https://drive.google.com/open?id=1uL704heZUKO40K_FwFqH780AoITmjNxC"),
    getDriveImageUrl("https://drive.google.com/open?id=1vqOkNOf0KTI_aX355mvUGemu_jJXwbu5"),
    getDriveImageUrl("https://drive.google.com/open?id=1VgJpG9IVyje70xarleCCVY6ur_8SQRiN"),
    getDriveImageUrl("https://drive.google.com/open?id=17awSN9P5d9-sahFppvNmJsk6PwuNfoH6"),
  ],
  endPrice: 120000000,
    tanggalLelang: "2026-11-24",
    batasWaktuLelang: "-",
    jamLelang: "11:15 WIB",
},
  {
  id: "RLI_ELP_0265", // <-- PT. RAIHANA ARTHA BORNEO
  title: "AGUNAN LELANG HOTEL STRATEGIS & MARKETABLE",
  isHidden: true,
  type: "Tanah dan Bangunan",
  location: "Jl. Mayjend Sutoyo No. 76/Jl. Dewi Sartika RT. 01 RW. 013 Kel. Cililitan, Kec. Kramat Jati, Kota Jakarta Timur, Prov. DKI Jakarta",
  provinsi: "DKI Jakarta",
  kota: "Jakarta Timur",
  landArea: 7722,
  buildingArea: 7722,
  certificateType: "SHMSRS",
  description:
  `- 2 menit ke PGC Cililitan
- 2 menit ke Universitas Pertiwi
- 5 menit ke RS Restu Kasih
- 5 menit ke Lippo Plaza Kramat Jati
- 8 menit ke Gerbang Tol Jagorawi`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1ox5mEVUWkmJ2jobB-WgByYZeqntq3uD3"),
    getDriveImageUrl("https://drive.google.com/open?id=1kYp-cadmzeGK53TYX46qWRm5QnOeymMM"),
    getDriveImageUrl("https://drive.google.com/open?id=10WDIqBIdLEfeeyeNwl4551LiOIQegvcO"),
    getDriveImageUrl("https://drive.google.com/open?id=1XpsIFOav7vnPl2vAEGtUv2nzuu3yAe8m"),
    getDriveImageUrl("https://drive.google.com/open?id=1CUG0gj-ThQnPPUWRbJsGfaNBgTgH6MEf"),
  ],
  endPrice: 102481000000,
    tanggalLelang: "2026-12-29",
    batasWaktuLelang: "-",
    jamLelang: "13:35 WIB",
},
{
  id: "RLI_ELP_0264", // <-- PT. ATRIA MULTI ENERGI
  title: "AGUNAN LELANG RUKO 4 LANTAI STRATEGIS",
  isHidden: true,
  type: "Ruko",
  location: "Komplek Ruko Green Mansion Blok B No. 11 Kelurahan Kedaung Kali Angke, Kecamatan Cengkareng Kota Administrasi Jakarta Barat, Provinsi DKI Jakarta",
  provinsi: "DKI Jakarta",
  kota: "Jakarta Barat",
  landArea: 67,
  buildingArea: 263,
  certificateType: "SHGB",
  description:
  `- 4 menit ke Stasiun Pesing
- 5 menit ke RS EMC Graha Kedoya
- 6 menit ke Perumahan Green Garden
- 9 menit ke SMAN 57 Jakarta Barat
- 16 menit ke Gerbang Tol Kebon Jeruk`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1yVc1hc7bZre5j8VlMeq0NJNsjCTQ_GH_"),
    getDriveImageUrl("https://drive.google.com/open?id=1avFYTzJLLbMdsi6v871myJiwG1PiO89S"),
    getDriveImageUrl("https://drive.google.com/open?id=18K36NXIX3VGCP1yAZR3NmRg8BXTabSC-"),
    getDriveImageUrl("https://drive.google.com/open?id=1YLKnY6iV2r9xSWB6HCGfnTl19E3qhwS3"),
    getDriveImageUrl("https://drive.google.com/open?id=1mdRdn5ooEEsqWFmiLBOmN-nJsnPxjCV8"),
    getDriveImageUrl("https://drive.google.com/open?id=1qZjqmAuDw5ZnT2bPcWsS_LswXZq7y_tp"),
  ],
  endPrice: 4100000000,
    tanggalLelang: "2026-12-07",
    batasWaktuLelang: "-",
    jamLelang: "11:00 WIB",
},
{
  id: "RLI_ELP_0263", // <-- SUMIATI
  title: "AGUNAN LELANG RUMAH KONTRAKAN 5 PINTU",
  isHidden: true,
  type: "Rumah",
  location: "Jalan Remaja I, Gang Sorja 3 RT. 009 RW. 012, Kelurahan Gedong, Kecamatan Pasar Rebo, Kota Jakarta Timur, Provinsi DKI Jakarta",
  provinsi: "DKI Jakarta",
  kota: "Jakarta Timur",
  landArea: 335,
  buildingArea: 200,
  certificateType: "SHM",
  description:
  `- 3 menit ke Universitas Indraprasta PGRI
- 5 menit ke RSUD Pasar Rebo
- 7 menit ke Gerbang Tol Pondok Ranji
- 8 menit ke Terminal Bayangan Pasar Rebo
- 10 menit ke Mall Cijantung`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1dLzMrIXDCiQ1EswyoTQaP7zzVHP6So9W"),
    getDriveImageUrl("https://drive.google.com/open?id=1Ok9BX555zkc51hExz50FlzTTiJYBxW5J"),
    getDriveImageUrl("https://drive.google.com/open?id=11M1zrprurrG1rygTjiQ0EtTgDNp1UPxv"),
    getDriveImageUrl("https://drive.google.com/open?id=1o918qEribrJ1qEhELLdNz_pu0UifRW0D"),
    getDriveImageUrl("https://drive.google.com/open?id=196RK-s0HN8CRO-zrVyPtn7vawQXJUlU6"),
    getDriveImageUrl("https://drive.google.com/open?id=1nGJmLqj5Ww1c8iY7RDdiPgONE32HvHqx"),
  ],
  endPrice: 1831000000,
    tanggalLelang: "2026-11-24",
    batasWaktuLelang: "-",
    jamLelang: "10:10 WIB",
},
{
  id: "RLI_ELP_0262", // <-- PT. AM GROUP PERKASA (Tanah Pekarangan Luas)
  title: "SEGERA LELANG TANAH PEKARANGAN LUAS",
  isHidden: true,
  type: "Tanah",
  location: "Jalan Lingkungan, Desa Kambang, Kec. Jayapura, Kab. Ogan Komering Ulu Timur, Prov. Sumatera Selatan",
  provinsi: "Sumatera Selatan",
  kota: "Ogan Komering Ulu Timur",
  landArea: 247098,
  buildingArea: 0,
  certificateType: "SHM",
  description:
  `- 9 menit dari Pasar Lengot
- 9 menit dari SMPN 1 Jayapura
- 9 menit dari Pos Pol Jayapura
- 13 menit dari Wisata Mencar Jaya
- 16 menit dari Balai Desa Condong`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1yNNGPhFnpYqs7gDhpRr5hzE2ioKYUNug"),
    getDriveImageUrl("https://drive.google.com/open?id=1TWclg7leo9lP8G1YbsMucDoz9sBy5fs6"),
    getDriveImageUrl("https://drive.google.com/open?id=1aCqlgN9D8eOtA2BXevEEPBNo18loso0l"),
    getDriveImageUrl("https://drive.google.com/open?id=1tanolh4cDbRc4uFyKUebZQ1Vgtc2Dlyp"),
    getDriveImageUrl("https://drive.google.com/open?id=1nQFIpiCYXmtjd7qzs3jEbCE9JAxErR1B"),
  ],
  endPrice: 2730432900,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0261", // <-- NASYANTO
  title: "SEGERA LELANG RUMAH KONTRAKAN 6 PINTU",
  isHidden: true,
  type: "Rumah",
  location: "Jl. Cendrawasi (dilokasi Jl. Bakti Jaya II) No. 7 RT 001/RW 005, Kel. Sawah Baru, Kec. Ciputat, Kota Tangerang Selatan, Prov. Banten",
  provinsi: "Banten",
  kota: "Tangerang Selatan",
  landArea: 319,
  buildingArea: 402,
  certificateType: "SHM",
  description:
  `- 5 menit ke Bintaro Xchange Mall
- 6 menit ke Stasiun Jurangmangu
- 6 menit ke Universitas Pembangunan Jaya
- 7 menit ke Gerbang Tol Pondok Ranji
- 7 menit ke Rumah Sakit Premier Bintaro`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1-0QwopcI4AOMNptmXp8OQjTuZYRCXc5Z"),
    getDriveImageUrl("https://drive.google.com/open?id=1Qp_tNewuvgkKOJb4HpXa3K0Qf9qCJV1E"),
    getDriveImageUrl("https://drive.google.com/open?id=1bCEnea1bE0QDSKqLI4nn4QZOp-g4OIhf"),
    getDriveImageUrl("https://drive.google.com/open?id=1hm451xjZer81rX3NsPeMEf8EPYKgBE1h"),
    getDriveImageUrl("https://drive.google.com/open?id=1WlRQTZW7lHbsh-7AW7qUAF07ryVX5X-g"),
    getDriveImageUrl("https://drive.google.com/open?id=1YmeBQhijokuX4CDOI6SF2Wy5s4yeYgYp"),
  ],
  endPrice: 1408866260,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0260", // <-- PT. AM GROUP PERKASA (Tanah Kosong Luas)
  title: "SEGERA LELANG TANAH KOSONG LUAS",
  isHidden: true,
  type: "Tanah",
  location: "Jalan Lingkungan, Desa Kambang, Kec. Jayapura, Kab. Ogan Komering Ulu Timur, Prov. Sumatera Selatan",
  provinsi: "Sumatera Selatan",
  kota: "Ogan Komering Ulu Timur",
  landArea: 64382,
  buildingArea: 0,
  certificateType: "SHM",
  description:
  `- 9 menit dari Pasar Lengot
- 9 menit dari SMPN 1 Jayapura
- 9 menit dari Pos Pol Jayapura
- 13 menit dari Wisata Mencar Jaya
- 16 menit dari Balai Desa Condong`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1huU0Ss3SXCaolLlom5tgeDXz3HT12-YU"),
    getDriveImageUrl("https://drive.google.com/open?id=1SHJTqvauD5KI5hIe2pONFJnLDorH-WqS"),
    getDriveImageUrl("https://drive.google.com/open?id=1UoPK6f-dhwKmeFBPpWX2eUj9-oUoy-hj"),
  ],
  endPrice: 1295870500,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0259", // <-- PT. AM GROUP PERKASA (Rumah, Kantor, Mess & Workshop)
  title: "SEGERA LELANG RUMAH, KANTOR, MESS DAN WORKSHOP",
  isHidden: true,
  type: "Rumah",
  location: "Jalan Lintas Jayapura RT/RW. 001/001, Desa Jayapura, Kec. Jayapura, Kab. Ogan Komering Ulu Timur, Prov. Sumatera Selatan",
  provinsi: "Sumatera Selatan",
  kota: "Ogan Komering Ulu Timur",
  landArea: 6100,
  buildingArea: 732,
  certificateType: "SHM",
  description:
  `- 1 menit dari Pasar Lengot
- 2 menit dari SMPN 1 Jayapura
- 6 menit dari Wisata Mencar Jaya
- 6 menit dari Masjid Nurul Bakti
- 9 menit dari Balai Desa Condong`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1oRn3rrpI90LywIA9Et5f-TWlFOkzqhY-"),
    getDriveImageUrl("https://drive.google.com/open?id=1t11DfRdH9j4eL1aD-I7ioEs-HGoGk9z3"),
    getDriveImageUrl("https://drive.google.com/open?id=1MVMQ5RVXw2yhRPMlmG1yd5w_URL3XWcY"),
    getDriveImageUrl("https://drive.google.com/open?id=1Y7o777fyJToRlXM0K6Gd16vYW14G7e3O"),
    getDriveImageUrl("https://drive.google.com/open?id=1XZo47VujFr6GLi08pJtxnv_MRJWksEDA"),
    getDriveImageUrl("https://drive.google.com/open?id=1vhhiGSrMKCZGKlPx3omMHyx18Eb97Oom"),
    getDriveImageUrl("https://drive.google.com/open?id=1gziBBIWYtMI7CE5KznVBDzsxg808v9wG"),
    getDriveImageUrl("https://drive.google.com/open?id=1TxB0e02CfyVDhdC4FFgv-6WMaylPJCPW"),
    getDriveImageUrl("https://drive.google.com/open?id=119PRFHgbAvRKcIzirRhpV6FOx3bHs7l3"),
    getDriveImageUrl("https://drive.google.com/open?id=1wcUi0o66ue9IRMP_asH33K3E4Qs_JKSe"),
  ],
  endPrice: 1087458000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0258", // <-- WIDO NUGROHO
  title: "SEGERA LELANG RUMAH TINGGAL STRATEGIS",
  isHidden: true,
  type: "Rumah",
  location: "Jl. Mojo Klanggru No. 52 Kelurahan Mojo, Kecamatan Gubeng Kota Surabaya, Provinsi Jawa Timur",
  provinsi: "Jawa Timur",
  kota: "Surabaya",
  landArea: 116,
  buildingArea: 194,
  certificateType: "SHM",
  description:
  `- 3 menit ke Sentra Wisata Kuliner Dharmahusada
- 4 menit ke Kampus A Universitas Airlangga
- 5 menit ke Puskesmas Mojo Surabaya
- 6 menit ke Grand City Mall
- 8 menit ke Stasiun Gubeng`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1o2ZXMklyB5Da9YRSjDJcjECMR8C6zppd"),
    getDriveImageUrl("https://drive.google.com/open?id=1CJT7P6SYvJHBEfRvEpJ4oayDWHOkZRmd"),
    getDriveImageUrl("https://drive.google.com/open?id=1VfIN4ZmasWYs58F2axsp34XKf_N9G5U4"),
    getDriveImageUrl("https://drive.google.com/open?id=1AxsSGp0QOtr-dWMNJZST3BVDDx9F7X_F"),
    getDriveImageUrl("https://drive.google.com/open?id=1XYxUKPgXl0mp1uFfcE7EvlCdcAlTO_xH"),
    getDriveImageUrl("https://drive.google.com/open?id=16vGB2bkFzx-NXQwehIZ0B9DG1U3X1Bgx"),
  ],
  endPrice: 631000000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0257", // <-- PT. AM GROUP PERKASA (Tanah Perkebunan Luas)
  title: "SEGERA LELANG TANAH PERKEBUNAN LUAS",
  isHidden: true,
  type: "Tanah",
  location: "Jalan Lingkungan, Desa Kambang, Kec. Jayapura, Kab. Ogan Komering Ulu Timur, Prov. Sumatera Selatan",
  provinsi: "Sumatera Selatan",
  kota: "Ogan Komering Ulu Timur",
  landArea: 28900,
  buildingArea: 0,
  certificateType: "SHM",
  description:
  `- 9 menit dari Pasar Lengot
- 9 menit dari SMPN 1 Jayapura
- 9 menit dari Pos Pol Jayapura
- 13 menit dari Wisata Mencar Jaya
- 16 menit dari Balai Desa Condong`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1808OBbyM6xD0vOIWFzAOto8TdsWvQ8Tj"),
    getDriveImageUrl("https://drive.google.com/open?id=1iLoQr-qYzbD1yCmmXoofjCFm6Tx9DLbz"),
    getDriveImageUrl("https://drive.google.com/open?id=1MckAKI3nx4gw8dwYVmZFLmlQJ9ElCHiK"),
    getDriveImageUrl("https://drive.google.com/open?id=1OvtI8G8j5SfwFpeB9nLe7JrTfzkJkMIW"),
  ],
  endPrice: 325125000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
  {
  id: "RLI_ELP_0255", // <-- RUDY HARTONO ISKANDAR
  title: "AGUNAN LELANG HUNIAN KAWASAN ELIT",
  isHidden: true,
  type: "Rumah",
  location: "Komplek Bukit Golf Pondok Indah, Jalan Bukit Golf 1 Sektor III Blok PD No. 12A, Kel. Pondok Pinang, Kec. Kebayoran Lama, Kota Jakarta Selatan, Provinsi DKI Jakarta",
  provinsi: "DKI Jakarta",
  kota: "Jakarta Selatan",
  landArea: 1450,
  buildingArea: 685,
  certificateType: "SHM",
  description:
  `- 8 menit dari Pondok Indah Mall 2
- 11 menit dari Universitas Prasetiya Mulya
- 12 menit dari Urban Forest Cipete
- 15 menit dari Rumah Sakit Umum Fatmawati
- 17 menit dari Stasiun MRT Lebak Bulus
Lebar Jalan: ±6 meter (mobil bisa simpangan). Hadap: Selatan. Fasilitas: Listrik & Air PDAM. Lingkungan bebas banjir.`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1cgWly94Yhkg2ELehlEGbPFlMZM3Emily"),
    getDriveImageUrl("https://drive.google.com/open?id=1Uq0Aw1qniMyqUxCN08SgDLY3intRzQWb"),
    getDriveImageUrl("https://drive.google.com/open?id=1vaAkVIuyW3YxgH0xt9i6KvGYpx_rL2pb"),
    getDriveImageUrl("https://drive.google.com/open?id=1kzr67EW9vOflhyY55piqFSy6gA4BbKWD"),
    getDriveImageUrl("https://drive.google.com/open?id=1EH5mYwpgjLs1tH3V3VV47in-wRT9u88z"),
    getDriveImageUrl("https://drive.google.com/open?id=1U5aiKO8st_KLIbur2yTxmMVbNHIEnHy7"),
  ],
  endPrice: 75000000000,
    tanggalLelang: "2026-11-11",
    batasWaktuLelang: "-",
    jamLelang: "14:35 WIB",
},
{
  id: "RLI_ELP_0254", // <-- PT. BAHTERA DINGGA JAYA
  title: "SEGERA LELANG PABRIK, KANTOR DAN MESS",
  isHidden: true,
  type: "Pabrik",
  location: "Jl. Raya Pangleseran Km. 15, Desa Parakanlim, Kec. Cikembar, Sukabumi, Prov. Jawa Barat",
  provinsi: "Jawa Barat",
  kota: "Sukabumi",
  landArea: 24175,
  buildingArea: 5266,
  certificateType: "SHM",
  description:
  `- 3 menit dari Klinik Harapan Hidup
- 4 menit dari Wisata Kebun Pinus CMV
- 5 menit dari Pasar Pangleseran
- 6 menit dari Penggilingan Padi Cikiray
- 8 menit dari Gerbang Tol Lambu Kibang
Terdiri dari Bangunan Pabrik, Kantor, Kantin dan Pos Jaga, Mess dan Masjid, Ruang Mekanik. Tersedia Listrik Kapasitas 345 KVA dan Air Sumur Artesis.`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1ljKWeIJmv9dGpxGbv3WHFJfAL3eImTsd"),
    getDriveImageUrl("https://drive.google.com/open?id=1pfFEiOdu_ENShL8fhCn2TtZzvV8XhYM7"),
    getDriveImageUrl("https://drive.google.com/open?id=1FVYNwlzLdMyB0r-niRExb9XTXfm0vcxF"),
    getDriveImageUrl("https://drive.google.com/open?id=1AJH5gPd6YnxJnS-owYmOeU8Nn8kphSFX"),
    getDriveImageUrl("https://drive.google.com/open?id=1VNzXJ_eoyRL7ygrRfPgUZOfSBXdObUmU"),
    getDriveImageUrl("https://drive.google.com/open?id=1_YYXIuhWjo0G3i3oMb-9jYzfXj_NL6fi"),
    getDriveImageUrl("https://drive.google.com/open?id=1g_6xU2E1G5b63KHqQrIxCDu5uzmTdsIc"),
    getDriveImageUrl("https://drive.google.com/open?id=15Ol9FjVR2FUZJVQcabAiNJ9INKA7BJo2"),
    getDriveImageUrl("https://drive.google.com/open?id=1By0RtlKGJcQuud6PKTrnZ6lLGRYv-lxw"),
    getDriveImageUrl("https://drive.google.com/open?id=1S_SfjHoWBDjIJM1wW0GlFK72y-3jHxTa"),
  ],
  endPrice: 15003000000,
    tanggalLelang: "2026-11-26",
    batasWaktuLelang: "-",
    jamLelang: "10:00 WIB",
},
{
  id: "RLI_ELP_0253", // <-- PT. JUNIOR CAHAYA INDONESIA
  title: "AGUNAN LELANG DUA BANGUNAN HOMESTAY STRATEGIS",
  isHidden: true,
  type: "Rumah",
  location: "Jalan Sunan Drajat No. 31, Kel. Jemberkidul, Kec. Kaliwates, Kab. Jember, Prov. Jawa Timur",
  provinsi: "Jawa Timur",
  kota: "Jember",
  landArea: 1610,
  buildingArea: 3380,
  certificateType: "SHM",
  description:
  `- 2 menit ke Rumah Sakit Bina Sehat
- 6 menit ke Lippo Plaza Jember
- 10 menit ke Stasiun Jember
- 13 menit ke Universitas Jember
- 13 menit ke Jember Mini Zoo`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=165XLZQRe_ir4T0t6EUbN92Rn9qVkmNO9"),
    getDriveImageUrl("https://drive.google.com/open?id=1oIz3Qg3xf2xeynlht_yc8ZQvl-l1iy3L"),
    getDriveImageUrl("https://drive.google.com/open?id=1yimo7K4MTW00YEcCaIMK6J7n8J3tMgJv"),
    getDriveImageUrl("https://drive.google.com/open?id=10Fjh9LwM-lNwzzDdreE82lvOmTDl6VuB"),
  ],
  endPrice: 7400000000,
  tanggalLelang: "2026-10-27",
  batasWaktuLelang: "-",
      jamLelang: "14:00 WIB",
},
{
  id: "RLI_ELP_0251", // <-- RUDY HERMANSYAH
  title: "AGUNAN LELANG HUNIAN NYAMAN 1 LANTAI",
  isHidden: true,
  type: "Rumah",
  location: "Perumahan Taman Jatisari Permai Cluster Grand Victoria Blok AV No. 17, Kelurahan Jatisari, Kecamatan Jatiasih, Kota Bekasi, Jawa Barat",
  provinsi: "Jawa Barat",
  kota: "Bekasi",
  landArea: 242,
  buildingArea: 43,
  certificateType: "SHM",
  description:
  `- 3 menit ke Ohana Waterpark
- 4 menit ke Pasar Kaget AURI
- 5 menit ke Gereja Pouk
- 12 menit ke Rumah Sakit Jatisampurna
- 20 menit ke Plaza Cibubur
Lebar jalan aset ± 6 meter (mobil bisa simpangan). Aset menghadap ke selatan. Aset 1 Lantai, 2 Kamar Tidur, 1 Kamar Mandi.`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1AVAl4p3LY_ZnpggOuqZkfe7dGHiUOpK8"),
    getDriveImageUrl("https://drive.google.com/open?id=1oVKDTgwJnd6bm80w6ypvITgdeL41vVPi"),
    getDriveImageUrl("https://drive.google.com/open?id=1OeLrB__FLT_jy3dhLLadmZQB4u3abR3l"),
    getDriveImageUrl("https://drive.google.com/open?id=1uuMwX21xSqY7YInAflBkyHm4lWld_HLH"),
    getDriveImageUrl("https://drive.google.com/open?id=15huEtTHr-XV0-VGWHfmNQU9S64pSJHr9"),
    getDriveImageUrl("https://drive.google.com/open?id=1misBWRMR857pcXialwqkbqMCjEtGv-GD"),
  ],
  endPrice: 1017000000,
  tanggalLelang: "2026-12-03",
  batasWaktuLelang: "-",
  jamLelang: "10:00 WIB",
},
{
  id: "RLI_ELP_0250", // <-- ERLANGGA WICAKSANA
  title: "SEGERA LELANG RUMAH TINGGAL",
  isHidden: true,
  type: "Rumah",
  location: "Perumahan Cibubur City Blok D 1 No. 6, Desa Nagrak, Kecamatan Gunung Putri, Kabupaten Bogor, Jawa Barat",
  provinsi: "Jawa Barat",
  kota: "Bogor",
  landArea: 160,
  buildingArea: 45,
  certificateType: "SHM",
  description:
  `- 5 menit ke Mall Ciputra Cibubur
- 8 menit ke Taman Teluk SebongAM
- 8 menit ke Gerbang Tol Jayakarta
- 14 menit ke Pasar Kranggan
- 14 menit ke Stasiun LRT Harjamukti
Aset menghadap ke tenggara. Lebar jalan aset ±6 meter (mobil bisa sampingan).`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1g-YB-Liq6u1fSiUPW5TWnTSRyyumBFlf"),
    getDriveImageUrl("https://drive.google.com/open?id=1wkbqdJWy_cFBZzOLjaAZBb2m0TYpbk0U"),
    getDriveImageUrl("https://drive.google.com/open?id=1sIt6auf6S6OjIEI3X1ipThc-z0jF0y3Q"),
  ],
  endPrice: 822700000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0249", // <-- MEIDA SUMARTINI
  title: "AGUNAN LELANG RUMAH TINGGAL",
  isHidden: true,
  type: "Rumah",
  location: "Jalan Malaka Jaya No. 24 RT. 005/RW. 011, Kelurahan Rorotan, Kecamatan Cilincing, Kota Jakarta Utara, Provinsi DKI Jakarta",
  provinsi: "DKI Jakarta",
  kota: "Jakarta Utara",
  landArea: 101,
  buildingArea: 71,
  certificateType: "SHM",
  description:
  `- 6 menit ke SMP Negeri 200 Jakarta
- 13 menit ke AEON Mall JGC
- 13 menit ke Rumah Sakit Mayapada
- 14 menit ke Transera Waterpark
- 16 menit ke Gerbang Tol Semper`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1ep-Od3oWerXyad5Ps-ELS96OdCSOuuIg"),
    getDriveImageUrl("https://drive.google.com/open?id=1hbaJl4kYcRsBczWOc8RxrTH1WmAR7566"),
    getDriveImageUrl("https://drive.google.com/open?id=1cNllx8jxTQnC5wznYCjBoO_5G4kWs-_Q"),
    getDriveImageUrl("https://drive.google.com/open?id=1iw2gIaSGOgxmbmvH8bGrSyiay4HZhM-i"),
    getDriveImageUrl("https://drive.google.com/open?id=1J-5x8G4gcyrsYotuVAXijRXYsF5cek8E"),
    getDriveImageUrl("https://drive.google.com/open?id=16IzK6x5oft-MyW-PzjoRB4Em1rHZWsoe"),
    getDriveImageUrl("https://drive.google.com/open?id=1xewwF02YAlBfPXNXO5AqaKbIUidf-EJJ"),
    getDriveImageUrl("https://drive.google.com/open?id=1scD1vRdXV-iNvoPzef69hSDlHwqTuRCW"),
    getDriveImageUrl("https://drive.google.com/open?id=19396gBT7c_vFMtEtp2nI-aSL_mXmUFj7"),
    getDriveImageUrl("https://drive.google.com/open?id=1LuMxnnyAziopJ4iGSN04NYggUxdBjime"),
  ],
  endPrice: 689700000,
  tanggalLelang: "2026-10-20",
  batasWaktuLelang: "-",
      jamLelang: "10:00 WIB",
},
  {
  id: "RLI_ELP_0248", // <-- PT. KURNIA BENTAN SEJAHTERA
  title: "AGUNAN LELANG BANGUNAN KONDOTEL",
  isHidden: true,
  type: "Tanah dan Bangunan",
  location: "Jl. Panca Marga, Desa Sebong Pereh, Kec. Teluk Sebong, Kab. Bintan, Provinsi Kepulauan Riau",
  provinsi: "Kepulauan Riau",
  kota: "Bintan",
  landArea: 47419,
  buildingArea: 23969,
  certificateType: "SHGB",
  description:
  `- 1 menit ke Pantai Sakerah
- 2 menit ke Taman Teluk Sebong
- 3 menit ke Posyandu Sekera
- 7 menit ke D'Mario Sunset Resto
- 8 menit ke Gereja Katolik Santa Perawan Maria
Kapasitas Bangunan: 5 Lantai, 1 Basement, 327 Kamar. Proses Pembangunan 93,67%.`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1FPEd3kx_VoplACLbWJKaIjZda3jc0_kX"),
    getDriveImageUrl("https://drive.google.com/open?id=1jukppC5yyz-1NwQhQBVBre48YvH7lXPN"),
    getDriveImageUrl("https://drive.google.com/open?id=1uC33jCVhuyMEpuIdBD8EbZ2xEgK2j7F6"),
    getDriveImageUrl("https://drive.google.com/open?id=1SiuvH6LSThj9Dijq70JHTj_ZbOGTcavh"),
    getDriveImageUrl("https://drive.google.com/open?id=1o8j4Ln5ucNM3bN2-gQ_1KkRzPaMak-dE"),
    getDriveImageUrl("https://drive.google.com/open?id=1PUNcskZ9Haz-xjgnQYjHJBww-Xyd4yTV"),
  ],
  endPrice: 180000000000,
    tanggalLelang: "2026-12-21",
    batasWaktuLelang: "-",
    jamLelang: "10:00 WIB",
},
{
  id: "RLI_ELP_0247", // <-- MATRA MANDIRI PRIMA
  title: "AGUNAN LELANG TANAH LAHAN USAHA",
  isHidden: true,
  type: "Tanah",
  location: "Jl. Merdeka No. 91, Kelurahan Kebon Kelapa, Kecamatan Bogor Tengah, Kota Bogor, Provinsi Jawa Barat",
  provinsi: "Jawa Barat",
  kota: "Bogor",
  landArea: 1946,
  buildingArea: 0,
  certificateType: "SHGB",
  description:
  `- 4 menit ke Stasiun Bogor
- 5 menit ke RS. Dr. H. Marzoeki Mahdi
- 5 menit ke SPBU Pertamina COCO 31.161.13
- 6 menit ke Alun-alun Kota Bogor
- 12 menit ke Tugu Kujang Bogor
Lebar jalan aset ±5 meter (mobil bisa simpangan). Aset menghadap ke timur. Aset masih tersedia listrik & menggunakan air sumur bor. Lingkungan bebas banjir.`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1wMbGi3DX7xNJEKmdSBNJL6OlZskNupzu"),
    getDriveImageUrl("https://drive.google.com/open?id=1OlDO_2Qjr_CzgAslALg_8KN75wAYggRz"),
    getDriveImageUrl("https://drive.google.com/open?id=1oNGQhVjhUbriWmeXc1hPQ0GSJ1XRW1Gf"),
    getDriveImageUrl("https://drive.google.com/open?id=11OJ0OGsSDmXyn1iQciJPIpbwj2x6RjNe"),
    getDriveImageUrl("https://drive.google.com/open?id=1ZTOj3HaKG7MQdD3mulFvKBS5jrKcAHX_"),
    getDriveImageUrl("https://drive.google.com/open?id=1oWPfYp-fqzgvt3P0huuirCa-tWHDEDjV"),
    getDriveImageUrl("https://drive.google.com/open?id=1aCTiHBjgDXsvqBo65qI-vLnQZZcZIgSG"),
    getDriveImageUrl("https://drive.google.com/open?id=1fgwTxLzrGjfGsUYDOxKS0pGRdZNvvwVW"),
    getDriveImageUrl("https://drive.google.com/open?id=1VGlP1A9mBvhNdH03AMu32A02SgN1CDZc"),
    getDriveImageUrl("https://drive.google.com/open?id=1wo0ah8TldiGwAEjs4bKOn8MgR99mLDvb"),
  ],
  endPrice: 17650000000,
    tanggalLelang: "2026-11-18",
    batasWaktuLelang: "-",
    jamLelang: "10:30 WIB",
},
{
  id: "RLI_ELP_0246", // <-- PT. DAYA MANDIRI TERBARUKAN
  title: "AGUNAN LELANG DUA UNIT RUKO 4 LANTAI",
  isHidden: true,
  type: "Ruko",
  location: "Komplek Graha Mas Fatmawati Blok B No. 10 dan 11 RT.002/RW.005, Kel. Cipete Utara, Kec. Kebayoran Baru, Kota Jakarta Selatan, Prov. DKI Jakarta",
  provinsi: "DKI Jakarta",
  kota: "Jakarta Selatan",
  landArea: 146,
  buildingArea: 640,
  certificateType: "SHGB",
  description:
  `- 3 menit ke ITC Fatmawati
- 3 menit ke MRT Haji Nawi
- 4 menit ke RSUD Kebayoran Baru
- 7 menit ke Padel Haven Jakarta
- 9 menit ke Pondok Indah Mall 1
Lebar aset: ± 12 m. Lebar jalan aset: ± 6 m (mobil bisa simpangan). Tersedia Air PDAM dan Listrik PLN.`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1qp_n71XaHOhu5kcnqYl523Fw3AE447RA"),
    getDriveImageUrl("https://drive.google.com/open?id=1vKS-OiYuRx-oH_UrqUe1hNDaXCYtJZ24"),
    getDriveImageUrl("https://drive.google.com/open?id=1a-NBeY5ddSSu9bEURdhpva1LYt8WXKEr"),
    getDriveImageUrl("https://drive.google.com/open?id=1-GGKO7v6nk4pr_f1KCaswg1c77wobEoe"),
    getDriveImageUrl("https://drive.google.com/open?id=1p5asajKFIb-KXNnQ1IJlYVSOatDa32RM"),
    getDriveImageUrl("https://drive.google.com/open?id=16V2X8X_UrAo4U0YCwTxFtzoS1JspudXQ"),
    getDriveImageUrl("https://drive.google.com/open?id=1rQpQLs1Vuea7O-z8t2j_Kn7VKBaBxJbH"),
  ],
  endPrice: 11000000000,
  tanggalLelang: "2026-10-20",
  batasWaktuLelang: "-",
  jamLelang: "14:15 WIB",
},
{
  id: "RLI_ELP_0245", // <-- KUNARTIK
  title: "AGUNAN LELANG RUMAH TINGGAL MINIMALIS",
  isHidden: true,
  type: "Rumah",
  location: "Desa Sumberagung, Kecamatan Plumpang, Kabupaten Tuban, Provinsi Jawa Timur",
  provinsi: "Jawa Timur",
  kota: "Tuban",
  landArea: 117,
  buildingArea: 160,
  certificateType: "SHM",
  description:
  `- 1 menit dari Masjid Nurhadi
- 1 menit dari Indomaret Sumberagung
- 6 menit dari SMPN 1 Plumpang
- 11 menit dari Klinik Medika Mandiri Plumpang
- 14 menit dari Taman Sendang Asmoro
Aset menghadap ke timur. Aset memiliki listrik dan kombinasi air PDAM dan air sumur. Lebar jalan aset < 5 meter (mobil tidak bisa masuk).`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1_TZhYx6zCdzui-mWDRs7fKAy8ByK1UlD"),
    getDriveImageUrl("https://drive.google.com/open?id=1HUj92FKxne9EqxOWhCCbVTNOobf-HSMk"),
    getDriveImageUrl("https://drive.google.com/open?id=1iK6MbTSPbDTgXYsRWyaeiqNHkTCWTT_5"),
  ],
  endPrice: 383000000,
  tanggalLelang: "2026-10-15",
  batasWaktuLelang: "-",
  jamLelang: "10:00 WIB",
},
{
  id: "RLI_ELP_0244", // <-- KUNARTIK
  title: "AGUNAN LELANG TOKO KOMERSIAL",
  isHidden: true,
  type: "Ruko",
  location: "Desa Sumberagung, Kecamatan Plumpang, Kabupaten Tuban, Provinsi Jawa Timur",
  provinsi: "Jawa Timur",
  kota: "Tuban",
  landArea: 73,
  buildingArea: 73,
  certificateType: "SHM",
  description:
  `- 2 menit dari Taman Jaka Tarub
- 2 menit dari Masjid Al-Musa Sumberagung
- 3 menit dari Area Pabrik Batu Bata
- 5 menit dari Agrowisata Belimbing Jambon
- 6 menit dari SMPN 1 Plumpang
Aset menghadap ke utara. Aset memiliki listrik dan kombinasi air PDAM dan air sumur. Lebar jalan aset < 5 meter (mobil tidak bisa simpangan).`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=13wNtVwizXwrfWUUL8yI7lgEilrnnZv1h"),
    getDriveImageUrl("https://drive.google.com/open?id=1zKQUTnIerXcMSgbPVdlii-JWiSHvyd_n"),
    getDriveImageUrl("https://drive.google.com/open?id=1aMpcamOwYpg_k1pUhi6dVhQJD_1yEhOS"),
    getDriveImageUrl("https://drive.google.com/open?id=1Ll4qEVaKps4SQsOdHKYu-5dHVcbOGGBB"),
    getDriveImageUrl("https://drive.google.com/open?id=1jd8onkSKDfvqg5dVFfTzeMrZJe1bksVc"),
    getDriveImageUrl("https://drive.google.com/open?id=1XhaitvVhRREjPWmrgGAv5jvwGCPwDWVJ"),
    getDriveImageUrl("https://drive.google.com/open?id=1o6g0UU_JuPBOW0-TKOhpre_QbGfsBtF_"),
  ],
  endPrice: 172000000,
  tanggalLelang: "2026-10-15",
  batasWaktuLelang: "-",
  jamLelang: "10:00 WIB",
},
{
  id: "RLI_ELP_0242", // <-- PT. HASHIMA WIRA BERSAUDARA
  title: "AGUNAN LELANG RUMAH TINGGAL, GUDANG & MESS",
  isHidden: true,
  type: "Rumah",
  location: "Jl. Damai, No. 170, RT/RW. 006/002, Kel. Jatikramat, Kec. Jatiasih, Kota Bekasi, Prov. Jawa Barat",
  provinsi: "Jawa Barat",
  kota: "Bekasi",
  landArea: 1874,
  buildingArea: 779.47,
  certificateType: "SHM",
  description:
  `- 2 menit ke Masjid Ziyadatul Akmal
- 5 menit ke RS Mitra Keluarga Jatiasih
- 10 menit dari Pintu Tol Jatiasih 1
- 14 menit ke SMKN 9 Kota Bekasi
- 22 menit ke Grand Galaxy Park`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1etIa6JY2GsUCreMl593gmMmyO-CHavbL"),
    getDriveImageUrl("https://drive.google.com/open?id=1CVis3uULu3C7wiCsU3AgZ0HOroEYWx2D"),
    getDriveImageUrl("https://drive.google.com/open?id=1zlYbLxY6gwpRIB2HBZBjSA6RoBb2HX3t"),
    getDriveImageUrl("https://drive.google.com/open?id=19lCOSMqpgPvs6a8GWCHFbX1_HS035Eyr"),
    getDriveImageUrl("https://drive.google.com/open?id=1qDlX65zPrbg3gGSsH-_vSAvCZzJ-eqgP"),
    getDriveImageUrl("https://drive.google.com/open?id=1rEq3u_cncTroQuNigcKogf1t-lWl6qxQ"),
    getDriveImageUrl("https://drive.google.com/open?id=1IcF6groVmlk9Aq7MOi2jy4kGzjA2EmZI"),
    getDriveImageUrl("https://drive.google.com/open?id=1Ji4Ch9VbgmOrl6HnvjOKj6GqCxHyXdpc"),
    getDriveImageUrl("https://drive.google.com/open?id=1XaGjgS8ovsIjN0tzuxjFTEnu12a_ACA9"),
    getDriveImageUrl("https://drive.google.com/open?id=1vwIL8CsQae3a-g3Xca71mFBVol3_qhE2"),
  ],
  endPrice: 3115000000,
    tanggalLelang: "2026-12-30",
    batasWaktuLelang: "-",
    jamLelang: "10:00 WIB",
},
{
  id: "RLI_ELP_0241", // <-- NUR KHOLIS
  title: "AGUNAN LELANG TANAH KOSONG (PEMAKAIAN GUDANG)",
  isHidden: true,
  type: "Tanah",
  location: "Jalan Kutorejo - Bangsal, Desa Kaligoro, Kecamatan Kutorejo, Kabupaten Mojokerto, Provinsi Jawa Timur",
  provinsi: "Jawa Timur",
  kota: "Mojokerto",
  landArea: 1871,
  buildingArea: 0,
  certificateType: "SHM",
  description:
  `- 1 menit dari Masjid Baiturrohim
- 3 menit dari Pasar Kebon
- 4 menit dari Balai Dusun Sudimoro
- 5 menit dari Pondok Pesantren Wenang
- 8 menit dari RS Sido Waras`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=10KWr3tkulHiJTTBtPn6pzhWtOwMMs3Gt"),
    getDriveImageUrl("https://drive.google.com/open?id=1kh20GkC53olPm2SUnFgHYXgIhfxMYcN0"),
    getDriveImageUrl("https://drive.google.com/open?id=13utuwl9bxyZECNUfGgB29RjCrAEeP4kx"),
    getDriveImageUrl("https://drive.google.com/open?id=1njRnnmKYwl7zp44MfsIZzY_QfXJEOY4D"),
    getDriveImageUrl("https://drive.google.com/open?id=1bBNU1GMs-Bwv3Aa16o5Jg6nswhpALHk_"),
    getDriveImageUrl("https://drive.google.com/open?id=1Xj8hUvDZXjjUAvmvvcZLjlHCr6lN6P3m"),
    getDriveImageUrl("https://drive.google.com/open?id=1f2McM7Gpv66KZM9LjIhb2AWR3Y0U2bU7"),
    getDriveImageUrl("https://drive.google.com/open?id=1DdpsgCxrSiCZ4rcHgqVS8tjuvXoBWLcP"),
    getDriveImageUrl("https://drive.google.com/open?id=1g5YH9OX92s7leQt3MTxLacpQ9cwM9uAv"),
    getDriveImageUrl("https://drive.google.com/open?id=1Lprs_PJF-2bSVA_1o_7dxOOiIlc_2lZa"),
  ],
  endPrice: 1908000000,
  tanggalLelang: "2026-10-13",
  batasWaktuLelang: "-",
  jamLelang: "10:15 WIB",
},
{
  id: "RLI_ELP_0240", // <-- EMY DYAH SUSANTI
  title: "AGUNAN LELANG RUMAH TINGGAL NYAMAN",
  isHidden: true,
  type: "Rumah",
  location: "Jalan Raya Permata Suci No. 94, Desa Suci, Kecamatan Manyar, Kabupaten Gresik, Provinsi Jawa Timur",
  provinsi: "Jawa Timur",
  kota: "Gresik",
  landArea: 180,
  buildingArea: 150,
  certificateType: "SHM",
  description:
  `- 2 menit dari Menara Eifel World Park
- 4 menit dari Sekar Kedaton Gresik
- 13 menit dari RSUD Ibnu Sina Gresik
- 14 menit dari Gerbang Tol Kebomas
- 16 menit Icon Mall Gresik`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1QJfKSEE6rivW-DetC2wF1TgmTJ6NkKAK"),
    getDriveImageUrl("https://drive.google.com/open?id=1lrcxHJwJBqgRNRm_KnpzjlTN70zXNke4"),
    getDriveImageUrl("https://drive.google.com/open?id=1YrbO7Qh0EKprf0LbokRWUm2hvxV48VEO"),
    getDriveImageUrl("https://drive.google.com/open?id=1UC-7JduRkuLTu_aw7H2VqBQp7hK-oS9L"),
    getDriveImageUrl("https://drive.google.com/open?id=1uiFm5WGIpn74BX9Vw8dLX5Y8H4uCQwMw"),
    getDriveImageUrl("https://drive.google.com/open?id=1ulZboQVWlqWQ4BpQ0EsyNwdG6S1NEeOe"),
  ],
  endPrice: 1400000000,
    tanggalLelang: "2026-11-12",
    batasWaktuLelang: "-",
    jamLelang: "10:30 WIB",
},
{
  id: "RLI_ELP_0239", // <-- RATNA ENY MOERJATI
  title: "SEGERA LELANG RUMAH 2 LANTAI STRATEGIS",
  isHidden: true,
  type: "Rumah",
  location: "Jalan Gunung Anyar Jaya IIIA RT 010 RW 04, Kel. Gununganyar, Kec. Gununganyar, Kota Surabaya, Prov. Jawa Timur",
  provinsi: "Jawa Timur",
  kota: "Surabaya",
  landArea: 104,
  buildingArea: 104,
  certificateType: "SHM",
  description:
  `- 2 menit dari SMP Negeri 62 Surabaya
- 4 menit dari UPN "Veteran"
- 7 menit dari Griya Pesona Asri (YKP)
- 8 menit dari RSUD Eka Candrarini
- 13 menit dari Transmart Rungkut Surabaya
Listrik PLN & Saluran Air Bersih. Lantai 1 terdiri dari: Carport, Ruang tamu, 1 Kamar tidur, 1 Kamar mandi, Dapur. Lantai 2 terdiri dari: 4 Kamar tidur, 1 Kamar Mandi, Jemuran/Balkon.`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1PuGI0gpV7vd2K6GRN--EP0Ncg7-_iWlr"),
    getDriveImageUrl("https://drive.google.com/open?id=1_eDs1aYCJVEPFFgcmMqpN6IRTZLG5GnP"),
    getDriveImageUrl("https://drive.google.com/open?id=1sms4XjwD6eZJg9_F6yv9AOMUUOwvn2VI"),
    getDriveImageUrl("https://drive.google.com/open?id=1jq-yns2XjWpX6NdbkYH5DXRbNS0Wfg6C"),
    getDriveImageUrl("https://drive.google.com/open?id=1ZNMI0jb31RB8o2C5K9P1qtc2Rhs-AkVa"),
    getDriveImageUrl("https://drive.google.com/open?id=1FEv1_TKj2zKxfszxhbYVXUANgzBCZfbX"),
    getDriveImageUrl("https://drive.google.com/open?id=1ce8VvOzPwxX_oxuJCUhPxE_ZeOhxbgKF"),
    getDriveImageUrl("https://drive.google.com/open?id=1Jt-r7IwqTmInuTRSQzPLJJrxO0fPw52K"),
    getDriveImageUrl("https://drive.google.com/open?id=1S-2V154PaJ5zbHsW2zj-XCLgT3YbpIji"),
    getDriveImageUrl("https://drive.google.com/open?id=1ImE7gif_oBU492tanJuXzLoR9L3dE2FE"),
  ],
  endPrice: 478000000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0238", // <-- NUR KHOLIS
  title: "AGUNAN LELANG TANAH SAWAH LUAS & STRATEGIS",
  isHidden: true,
  type: "Tanah",
  location: "Jalan Desa Lingkungan, Desa Kaligoro, Kecamatan Kutorejo, Kabupaten Mojokerto, Provinsi Jawa Timur",
  provinsi: "Jawa Timur",
  kota: "Mojokerto",
  landArea: 2350,
  buildingArea: 0,
  certificateType: "SHM",
  description:
  `- 1 menit dari Masjid Baiturrohim
- 3 menit dari Pasar Kebon
- 4 menit dari Balai Dusun Sudimoro
- 5 menit dari Pondok Pesantren Wenang
- 8 menit dari RS Sido Waras`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1X8xZWziQzRhLbmojj8Wed4y1tvR1ocJX"),
    getDriveImageUrl("https://drive.google.com/open?id=1bG31iKD6x5NIaGHZsT3WcvaiAw0G7v25"),
    getDriveImageUrl("https://drive.google.com/open?id=1NMthRe0TylQMv-TpbhR3u2pzmOxHs63L"),
    getDriveImageUrl("https://drive.google.com/open?id=1gxfBuzlr4VC4ayirgdVv4IRRhuufon-O"),
    getDriveImageUrl("https://drive.google.com/open?id=1a9s2b2mKY529I0kbNkD4JQV29_lIkseO"),
  ],
  endPrice: 400000000,
  tanggalLelang: "2026-10-13",
  batasWaktuLelang: "-",
  jamLelang: "10:15 WIB",
},
{
  id: "RLI_ELP_0237", // <-- UMAR HARDY
  title: "AGUNAN LELANG TANAH LADANG PERTANIAN STRATEGIS",
  isHidden: true,
  type: "Tanah",
  location: "Desa Temaji, Kecamatan Jenu, Kab. Tuban, Jawa Timur",
  provinsi: "Jawa Timur",
  kota: "Tuban",
  landArea: 698,
  buildingArea: 0,
  certificateType: "SHM",
  description:
  `- 2 menit dari Kawasan Industri Tuban
- 2 menit dari Masjid An-Nur Desa Temaji
- 4 menit dari BNI Semen Gresik Tuban
- 5 menit dari Pantai Karangdowo
- 6 menit dari SPBU Pertamina 54.623.03
Lebar jalan aset +- 5 meter (mobil bisa simpangan). Aset menghadap ke utara. Aset memiliki listrik (diluar aset) dan air tanah.`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1z1AqmM0aWiJ877nEifmemcREhPG6svBm"),
    getDriveImageUrl("https://drive.google.com/open?id=1_NYomVa0SaROnHW1_cEl8ojvUxXGNzS3"),
    getDriveImageUrl("https://drive.google.com/open?id=19EfGqvjCFNeubHpX5WGccz75rU7z7wNc"),
    getDriveImageUrl("https://drive.google.com/open?id=1Z_3j5GkQuPpAP1mvkKKbwKQH2Uf28NTE"),
    getDriveImageUrl("https://drive.google.com/open?id=1BMPEoaS5dQ9z5i7XT42YFks151fFmdWw"),
    getDriveImageUrl("https://drive.google.com/open?id=1uFZ4ZbqqQJvYgd6Aw-aa4c9ZnlN_35ED"),
  ],
  endPrice: 392904000,
  tanggalLelang: "2026-10-07",
  batasWaktuLelang: "-",
  jamLelang: "10:15 WIB",
},
{
  id: "RLI_ELP_0236", // <-- NUR KHOLIS
  title: "AGUNAN LELANG TANAH SAWAH LUAS & STRATEGIS",
  isHidden: true,
  type: "Tanah",
  location: "Jalan Desa Kaligoro, Desa Kaligoro, Kecamatan Kutorejo, Kabupaten Mojokerto, Provinsi Jawa Timur",
  provinsi: "Jawa Timur",
  kota: "Mojokerto",
  landArea: 1813,
  buildingArea: 0,
  certificateType: "SHM",
  description:
  `- 1 menit dari Masjid Baiturrohim
- 3 menit dari Pasar Kebon
- 4 menit dari Balai Dusun Sudimoro
- 5 menit dari Pondok Pesantren Wenang
- 8 menit dari RS Sido Waras`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=15VieTEJB1U6bi0GlPRdGsaXadB5w1Lx3"),
    getDriveImageUrl("https://drive.google.com/open?id=1E1yK8n7qPaGsXFhhLUe1-i2CCT_a_T1P"),
    getDriveImageUrl("https://drive.google.com/open?id=1BaENI8uKJ9nXeBqNhAPBM-d3fmTZ9WVF"),
    getDriveImageUrl("https://drive.google.com/open?id=1l8E9C-M2oxEEMeADoBrI6sc94Gxxr5X7"),
    getDriveImageUrl("https://drive.google.com/open?id=1xDGS2_54romrVvo9hwG8Ti9CvaI7-5h3"),
  ],
  endPrice: 310000000,
  tanggalLelang: "2026-10-13",
  batasWaktuLelang: "-",
  jamLelang: "10:15 WIB",
},
{
  id: "RLI_ELP_0235", // <-- NUR KHOLIS
  title: "AGUNAN LELANG TANAH SAWAH",
  isHidden: true,
  type: "Tanah",
  location: "Jalan Desa Kaligoro, Desa Kaligoro, Kecamatan Kutorejo, Kabupaten Mojokerto, Provinsi Jawa Timur",
  provinsi: "Jawa Timur",
  kota: "Mojokerto",
  landArea: 1247,
  buildingArea: 0,
  certificateType: "SHM",
  description:
  `- 1 menit dari Masjid Baiturrohim
- 3 menit dari Pasar Kebon
- 4 menit dari Balai Dusun Sudimoro
- 5 menit dari Pondok Pesantren Wenang
- 8 menit dari RS Sido Waras`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1QcbY3SIlyzxywkD1nD5fXs4Dy_fjY_2S"),
    getDriveImageUrl("https://drive.google.com/open?id=1p41BLIymbRmnK39m91nwwzBSYZSFljXx"),
    getDriveImageUrl("https://drive.google.com/open?id=1DIRe73mVD6u6afSzTlhTelzwE_Iiht1v"),
    getDriveImageUrl("https://drive.google.com/open?id=17hSLQLQ02BFcv8iZcP-W23rR0VXDUbAt"),
    getDriveImageUrl("https://drive.google.com/open?id=1GFIftE8ZKvKh6ieXnOZ5tJ44hHkIaefT"),
    getDriveImageUrl("https://drive.google.com/open?id=1lq9ANjUcuDoj8O3Bb6e62ErJmcXndTis"),
    getDriveImageUrl("https://drive.google.com/open?id=1wItIUWC7hSTwl-D45ySjvCUZr4JNKLQ6"),
  ],
  endPrice: 212000000,
  tanggalLelang: "2026-10-13",
  batasWaktuLelang: "-",
  jamLelang: "10:15 WIB",
},
{
  id: "RLI_ELP_0234", // <-- NUR KHOLIS
  title: "AGUNAN LELANG RUMAH 1 LANTAI",
  isHidden: true,
  type: "Rumah",
  location: "Jalan Lingkungan, Desa Mojotamping, Kecamatan Bangsal, Kabupaten Mojokerto, Provinsi Jawa Timur",
  provinsi: "Jawa Timur",
  kota: "Mojokerto",
  landArea: 111,
  buildingArea: 39,
  certificateType: "SHM",
  description:
  `- 3 menit dari SMP Islam Terpadu Wenang
- 4 menit dari Pondok Pesantren Wenang
- 1 menit dari Masjid Baiturrohim
- 3 menit dari Pasar Kebon
- 8 menit dari RS Sido Waras
Aset menghadap ke timur. Lebar jalan depan aset ± 6 meter (mobil bisa simpangan).`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1sTP4OwsjkhkomzzH8EHB8A0veaAv9H5Z"),
    getDriveImageUrl("https://drive.google.com/open?id=1zgcIMG1UNsHvnR45XxFLIkOdeBNWeqYX"),
    getDriveImageUrl("https://drive.google.com/open?id=1zV69-g4VI0gEaczF-qrmylh4uK43edbs"),
    getDriveImageUrl("https://drive.google.com/open?id=1Hl8Jm88aoHMiC7WXYKTlOyCLpWGQAa5N"),
    getDriveImageUrl("https://drive.google.com/open?id=1QNDox6Xf-076bR7lLCmlJg7SPykoCjeM"),
  ],
  endPrice: 117000000,
  tanggalLelang: "2026-10-13",
  batasWaktuLelang: "-",
  jamLelang: "10:15 WIB",
},
  {
  id: "RLI_ELP_0233", // <-- PT. SPARTA WOODS
  title: "AGUNAN LELANG GUDANG PRODUKSI",
  isHidden: true,
  type: "Gudang",
  location: "Jl. Santren, Desa Keboananom, Kec. Gedangan, Kab. Sidoarjo, Prov. Jawa Timur",
  provinsi: "Jawa Timur",
  kota: "Sidoarjo",
  landArea: 10018,
  buildingArea: 7641,
  certificateType: "SHGB",
  description:
  `- 5 menit dari RSIA Metro Hospitals Sidoarjo
- 9 menit dari PT. Aneka Indomakmur
- 9 menit dari Depo Bangunan Sidoarjo
- 10 menit dari Surya Breeze Residence
- 14 menit dari Swiss-belinn Airport Surabaya
Rincian Bangunan: Kantor, Ruang Arsip, 3 Gudang, 3 Ruang Produksi, Bengkel, Klin Dry, Toilet, Ruang Genset dan Sarana Pelengkap`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1l3KKHLKjgMtbsLeh8eLWg81RM_j9ySyP"),
    getDriveImageUrl("https://drive.google.com/open?id=1lwh-vnEXV2tNG23Yl728vOd6rkfmovV7"),
    getDriveImageUrl("https://drive.google.com/open?id=1PrZ1tt2tzyC1waWRvDZspbvRsSqko6F7"),
  ],
  endPrice: 45000000000,
    tanggalLelang: "2026-12-17",
    batasWaktuLelang: "-",
    jamLelang: "10:45 WIB",
},
{
  id: "RLI_ELP_0232", // <-- PT. SPARTA WOODS
  title: "SEGERA LELANG BANGUNAN GUDANG LUAS",
  isHidden: true,
  type: "Gudang",
  location: "Jl. Santren, Desa Keboananom, Kec. Gedangan, Kab. Sidoarjo, Prov. Jawa Timur",
  provinsi: "Jawa Timur",
  kota: "Sidoarjo",
  landArea: 5860,
  buildingArea: 2602,
  certificateType: "SHM",
  description:
  `- 5 menit dari RSIA Metro Hospitals Sidoarjo
- 9 menit dari PT. Aneka Indomakmur
- 9 menit dari Depo Bangunan Sidoarjo
- 10 menit dari Surya Breeze Residence
- 14 menit dari Swiss-belinn Airport Surabaya
Total Bangunan: 4 Gudang, 1 Gudang Terbuka & 1 Mess Karyawan`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1V7xkFpfHM982f2lLE3E-OCEpTpP3NdyU"),
    getDriveImageUrl("https://drive.google.com/open?id=1LIzUhsXO4XvMNtDPQoRJe3bPeDK9lKfz"),
    getDriveImageUrl("https://drive.google.com/open?id=10rwUKiJGTU2H6QNbrMhrlnEpn23QFf60"),
    getDriveImageUrl("https://drive.google.com/open?id=1AIBasRg59alev5rok3s_2GnFuIJDfQtP"),
  ],
  endPrice: 24000000000,
    tanggalLelang: "2026-12-17",
    batasWaktuLelang: "-",
    jamLelang: "10:45 WIB",
},
{
  id: "RLI_ELP_0231", // <-- PT. AMI WOOD
  title: "AGUNAN LELANG GUDANG & KANTOR LUAS",
  isHidden: true,
  type: "Gudang",
  location: "Jl. Inspektur Soewoto Desa Sidodadi, Kec. Lawang, Kab. Malang, Provinsi Jawa Timur",
  provinsi: "Jawa Timur",
  kota: "Malang",
  landArea: 4420,
  buildingArea: 3464,
  certificateType: "SHM",
  description:
  `- 1 menit dari Kantor Desa Sidodadi
- 5 menit dari PT. Molindo Raya Industrial
- 7 menit dari Lawang Medical Hospital
- 7 menit dari PT. Otsuka Indonesia
- 8 menit ke Gerbang Tol Lawang
Bangunan Terdiri dari: 2 Gudang, Kantor 2 Lantai, Pos Satpam
Aset Menghadap: Selatan
Kondisi Aset: Sangat Terawat
Tersedia Air PDAM dan Listrik 164.000 VA`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1v1LTnHDWeCUDueoUvxI-CNVoJUxfNqT4"),
    getDriveImageUrl("https://drive.google.com/open?id=1TFcO_6aVTArCEVNgI--2jlihLy0neR4v"),
    getDriveImageUrl("https://drive.google.com/open?id=1vzGXufoP8vx2YPfAWPnIWOH1Lj2E_wy6"),
    getDriveImageUrl("https://drive.google.com/open?id=1O7DfHH1-RtgDjjB4ixAcSoT21aaELUrg"),
    getDriveImageUrl("https://drive.google.com/open?id=1n1iPcIYcverAAR16Lvw_gFDOFcvC3WWB"),
    getDriveImageUrl("https://drive.google.com/open?id=19QiVJiQ4M5jaZEFCRh8ftrAPpe9ZUJR1"),
    getDriveImageUrl("https://drive.google.com/open?id=1dklvUDKJDTjwsEQi6pZ4NzMEA-EwvTyw"),
    getDriveImageUrl("https://drive.google.com/open?id=1ikGxo_QrtUlQXY78DM17JvyZyVeWD8YH"),
    getDriveImageUrl("https://drive.google.com/open?id=1TNTpNzfeQLXPgHjjZAmgHf6Vobt6YXFV"),
    getDriveImageUrl("https://drive.google.com/open?id=1W7z_JGPl3AL90-jRY8VqoYJ5RRcQB5ME"),
  ],
  endPrice: 6000000000,
    tanggalLelang: "2026-12-15",
    batasWaktuLelang: "-",
    jamLelang: "10:15 WIB",
},
  {
  id: "RLI_ELP_0230", // <-- PT. BINTANG MANDIRI HANAFINDO
  title: "SEGERA LELANG PABRIK 3 LANTAI STRATEGIS",
  isHidden: true,
  type: "Tanah dan Bangunan",
  location: "Jl. Bendengan Utara No. 40, RT.03 RW.15, Kelurahan Penjaringan, Kecamatan Penjaringan, Kota Jakarta Utara, Provinsi DKI Jakarta",
  provinsi: "DKI Jakarta",
  kota: "Jakarta Utara",
  landArea: 4605,
  buildingArea: 4867,
  certificateType: "SHGB",
  description:
  `- 4 menit dari SMA Negeri 111 Jakarta
- 5 menit dari Hariston Hotel & Suites
- 6 menit dari Rumah Sakit Atma Jaya
- 13 menit dari Pluit Junction Mall
- 10 menit dari Gerbang Tol Gedong Panjang I`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1SmFgkwCIjDUg8jCtib-zjAHYmbpnp7Fa"),
    getDriveImageUrl("https://drive.google.com/open?id=1yR98bNx_7YqEIQkHJ_B7b0LpV3mVmud5"),
    getDriveImageUrl("https://drive.google.com/open?id=1T1wD2D4cmA16GhETey251pLeDs1sFsdA"),
    getDriveImageUrl("https://drive.google.com/open?id=18siQBwYTfdJYooTDARI9NDac9rDIa27g"),
    getDriveImageUrl("https://drive.google.com/open?id=18Ee1iv3_iJUwYVM_KGdeinPidKIemh1Q"),
    getDriveImageUrl("https://drive.google.com/open?id=1npq6IaTeywY7EHQhDx7VIQLy_H-fHhZm"),
    getDriveImageUrl("https://drive.google.com/open?id=1dOiq1k6_90cZB4iLPIHC9rAcJ_oEIk5u"),
    getDriveImageUrl("https://drive.google.com/open?id=1ebnk_xE3_DzJwdC-y61Pt4ElHeuQXt1C"),
    getDriveImageUrl("https://drive.google.com/open?id=1kWzEr-BR5Nz6DiP8hYSOFQnAfby3-r7D"),
    getDriveImageUrl("https://drive.google.com/open?id=1N3qyjl5jWNclqiK47huBz-sEA67EtRuw"),
  ],
  endPrice: 40500000000,
    tanggalLelang: "2026-12-01",
    batasWaktuLelang: "-",
    jamLelang: "10:15 WIB",
},
{
  id: "RLI_ELP_0229", // <-- PT ANTARA MAS GEMILANG
  title: "AGUNAN LELANG TANAH KOSONG LUAS",
  isHidden: true,
  type: "Tanah",
  location: "Jl. Raya Manyar, Desa Betoyoguci, Kec. Manyar, Kab. Gresik, Prov. Jawa Timur",
  provinsi: "Jawa Timur",
  kota: "Gresik",
  landArea: 26567,
  buildingArea: 0,
  certificateType: "SHM",
  description:
  `- 2 menit dari SPBU Pertamina 54.611.17 Manyar
- 4 menit dari RS Fathma Medika
- 7 menit dari Pasar Sembayat
- 12 menit dari Gerbang Tol Manyar
- 19 menit dari Pelabuhan JIIPE`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1CDY9Beg0O3qxLJrtL0y-Y8xr_Rp-JV6z"),
    getDriveImageUrl("https://drive.google.com/open?id=12kEtd_auoHasB3yx3W8fMwLs8O9ucGz7"),
    getDriveImageUrl("https://drive.google.com/open?id=1jJwaS9yjAMAHyeeDCPHYJf27ujhLl6sc"),
    getDriveImageUrl("https://drive.google.com/open?id=1lVOcJeBrIdShwQAO9tskPA1ceGzKBLai"),
    getDriveImageUrl("https://drive.google.com/open?id=1rBFmiGawu_G6jLuls3WAZqgN4vXuaEhT"),
    getDriveImageUrl("https://drive.google.com/open?id=1_Z2740EUqDIIHYNcDXKraA_9_T01zQek"),
  ],
  endPrice: 17250000000,
    tanggalLelang: "2026-11-24",
    batasWaktuLelang: "-",
    jamLelang: "10:00 WIB",
},
{
  id: "RLI_ELP_0228", // <-- BERLIANTO SUTIANTO
  title: "AGUNAN LELANG RUMAH MEWAH DUA LANTAI",
  isHidden: true,
  type: "Rumah",
  location: "Jl. Way Sekampung Atas No:5A Kec. Enggal Kel. Rawa Laut, Kota Bandar Lampung Prov. Lampung",
  provinsi: "Lampung",
  kota: "Bandar Lampung",
  landArea: 1487,
  buildingArea: 774,
  certificateType: "SHM",
  description:
  `- 1 menit ke Cafe BUN coffee
- 2 menit ke RS Ibu & Anak Mutiara Putri
- 2 menit ke Resto LG
- 3 menit ke Stadion Pahoman
- 7 menit ke RS Ibu & Anak Bunda Assyifa`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=15YOIaq8NPH7tKFJJCOMYvaBAVvhLE7lS"),
    getDriveImageUrl("https://drive.google.com/open?id=1-_oAhgycfYzeA6vguL-uV6p0eiMDdN15"),
    getDriveImageUrl("https://drive.google.com/open?id=18unIPyJPAjAHPCNNCpbQ6rASWJ0f3164"),
    getDriveImageUrl("https://drive.google.com/open?id=1PfPbeQQZZ3-L6LTlyeCUm8k_DHpCDhK5"),
    getDriveImageUrl("https://drive.google.com/open?id=1MCBkbBTSub4IlysqpfWd7Tf8E0UZhd-S"),
    getDriveImageUrl("https://drive.google.com/open?id=1akUlv-FCzFOi1p68YLy6XMPbWEbyN4iz"),
    getDriveImageUrl("https://drive.google.com/open?id=12UnBs30d4JkfbEx0Lp-PWfd-us4kQDkY"),
  ],
  endPrice: 11000000000,
  tanggalLelang: "2027-12-16",
  batasWaktuLelang: "-",
  jamLelang: "10:00 WIB",
},
{
  id: "RLI_ELP_0227", // <-- PT. KEBAYORAN JAYA INDAH UTAMA
  title: "AGUNAN LELANG RUMAH DUA LANTAI & RESTORAN",
  isHidden: true,
  type: "Rumah",
  location: "Perumahan Kelapa Gading Permai Jl. Pelepah Asri I Blok QJ-2 Kav No. 1, Kel. Kelapa Gading Barat, Kec. Kelapa Gading, Kota Jakarta Utara, Prov. DKI Jakarta",
  provinsi: "DKI Jakarta",
  kota: "Jakarta Utara",
  landArea: 334,
  buildingArea: 292,
  certificateType: "SHM",
  description:
  `- 8 menit ke SMAK 5 PENABUR Jakarta
- 12 menit dari RS Mitra Keluarga Kelapa Gading
- 14 menit ke Hotel Santika Kelapa Gading
- 16 menit ke Summarecon Mall Kelapa Gading
- 16 menit ke Mall of Indonesia (MOI)`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1_pyHyxNQSht4iNAPWvIwLKzWMEbE27r0"),
    getDriveImageUrl("https://drive.google.com/open?id=1QahdfW1RWwmiSDbmMfLF4jb6LWsH8zS6"),
    getDriveImageUrl("https://drive.google.com/open?id=1orMepo0jlGKU1OMQURNR9IQtOE7DppeN"),
    getDriveImageUrl("https://drive.google.com/open?id=1zGXu1CqCgYslPvUYo9JB29waATnXRZtj"),
    getDriveImageUrl("https://drive.google.com/open?id=1bAgwYCdZcGlwnmEyEtST2-VaItWjoD7B"),
    getDriveImageUrl("https://drive.google.com/open?id=1gijvKxD5o9sHKP46BOBhDUjjBbq3JeIz"),
  ],
  endPrice: 7546200000,
    tanggalLelang: "2026-11-12",
    batasWaktuLelang: "-",
    jamLelang: "10:00 WIB",
},
{
  id: "RLI_ELP_0226", // <-- HERWANTO AGUS SUBIANTO
  title: "AGUNAN LELANG RUMAH TINGGAL & TOKO",
  isHidden: true,
  type: "Ruko",
  location: "Jalan Raya Mangaran RT. 01 RW. 01, Desa Mangaran, Kecamatan Mangaran, Kabupaten Situbondo, Provinsi Jawa Timur",
  provinsi: "Jawa Timur",
  kota: "Situbondo",
  landArea: 935,
  buildingArea: 217,
  certificateType: "SHM",
  description:
  `- 1 menit ke Lapangan Mangaran
- 2 menit ke Pasar Mangaran
- 2 menit ke Puskesmas Mangaran
- 3 menit ke Masjid Al-Ikhlas
- 10 menit ke Pertamina Situbondo`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1pGV7t2lcw50i-FFko81PP69_4rVJWZek"),
    getDriveImageUrl("https://drive.google.com/open?id=1DqJlfDYVVK-3qY5BXwgvCnBQA5LQwseC"),
    getDriveImageUrl("https://drive.google.com/open?id=11haFWfATo5Uhrfxm5aHf0F-84KUeIJo8"),
    getDriveImageUrl("https://drive.google.com/open?id=135CA2Tt-D4bGhkuztKB-PQomLvCavatm"),
    getDriveImageUrl("https://drive.google.com/open?id=1bYCMpXf5n8dCxzho_pas85tnLNTJmWnm"),
  ],
  endPrice: 1102000000,
  tanggalLelang: "2026-09-21",
  batasWaktuLelang: "-",
      jamLelang: "10:10 WIB",
},
{
  id: "RLI_ELP_0225", // <-- DIVI IKA RAHMAWATI
  title: "SEGERA LELANG HUNIAN NYAMAN DUA LANTAI",
  isHidden: true,
  type: "Rumah",
  location: "Perumahan Safira Garden Blok D6 No. 2, Desa Sepande, Kec. Candi, Kab. Sidoarjo, Jawa Timur",
  provinsi: "Jawa Timur",
  kota: "Sidoarjo",
  landArea: 105,
  buildingArea: 88,
  certificateType: "SHM",
  description:
  `- 9 menit dari Puri Indah Tennis Court
- 10 menit dari Lippo Plaza Sidoarjo
- 11 menit dari SMAN 4 Sidoarjo
- 12 menit dari Rumah Sakit Delta Surya
- 12 menit Suncity Waterpark Sidoarjo`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=19uNuae3_Mz59-rBSe7yAra3tM4RdZm01"),
    getDriveImageUrl("https://drive.google.com/open?id=13Zn4U3oinDu7DKxubTuMJbaO7e3MPkup"),
    getDriveImageUrl("https://drive.google.com/open?id=1o_CunHmL-vMZttLmyZfQulbhQv0ZUdCg"),
  ],
  endPrice: 1026000000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0223", // <-- HAPPY
  title: "AGUNAN LELANG RUMAH TOKO STRATEGIS",
  isHidden: true,
  type: "Ruko",
  location: "Jalan Mayjen Bambang Yuwono No. 162, Desa Bakalanwringinpitu, Kecamatan Balongbendo, Kabupaten Sidoarjo, Provinsi Jawa Timur",
  provinsi: "Jawa Timur",
  kota: "Sidoarjo",
  landArea: 270,
  buildingArea: 63,
  certificateType: "SHM",
  description:
  `- 1 menit dari Indomaret Balong Bendo
- 3 menit dari POLSEK Balong Bendo
- 5 menit dari gerbang Tol Lebani Gresik
- 5 menit dari RS Anwar Medika
- 15 menit dari RSUD Sidoarjo Barat`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1tcjE0uTHZnHWe9XcLfRdSo5NPUpuu1yb"),
    getDriveImageUrl("https://drive.google.com/open?id=1HL_NQufCypux_N1JLxuMlAinr_NWnkfm"),
    getDriveImageUrl("https://drive.google.com/open?id=1hcEdMAILNFvrKAO9MM7WhksZk2xJSPSq"),
    getDriveImageUrl("https://drive.google.com/open?id=15T0tTvw---KjLKkQnT-zdxZGFDEYBRf7"),
    getDriveImageUrl("https://drive.google.com/open?id=1pyP3HufGuJ3c4_q-fy7kbwmL69nu2l23"),
  ],
  endPrice: 365000000,
    tanggalLelang: "2026-12-23",
    batasWaktuLelang: "-",
    jamLelang: "10:00 WIB",
},
{
  id: "RLI_ELP_0222", // <-- SYAIFUL AMAR
  title: "SEGERA LELANG HUNIAN NYAMAN",
  isHidden: true,
  type: "Rumah",
  location: "Perumahan Eramas Regency No. 8, Desa Curahjeru, Kecamatan Panji, Kabupaten Situbondo, Provinsi Jawa Timur",
  provinsi: "Jawa Timur",
  kota: "Situbondo",
  landArea: 122,
  buildingArea: 102,
  certificateType: "SHM",
  description:
  `- 1 menit dari Kantor Desa Curahjeru
- 1 menit dari Puskesmas Panji
- 1 menit dari SDIT Anak Insan Panji
- 3 menit dari Pabrik Gula Panji
- 4 menit ke Pasar Panji`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1YO7wGMEwBCWz9wbyCBVLQoOq0CfIeCMn"),
    getDriveImageUrl("https://drive.google.com/open?id=1Bht0kSlhgI0V03AgqcdiOJbBhr6isBU_"),
    getDriveImageUrl("https://drive.google.com/open?id=1QPW_0k_asEDBEnmWp310gtbiu6Abpc7N"),
  ],
  endPrice: 353000000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0221", // <-- AHMAD MARFUA
  title: "AGUNAN LELANG RUKO STRATEGIS",
  isHidden: true,
  type: "Ruko",
  location: "Istana Eramas No. 2, Jl. Raya Mangaran, Desa Curahjeru, Kecamatan Panji, Kabupaten Situbondo, Provinsi Jawa Timur",
  provinsi: "Jawa Timur",
  kota: "Situbondo",
  landArea: 78,
  buildingArea: 55,
  certificateType: "SHM",
  description:
  `- 1 menit dari Kantor Desa Curahjeru
- 1 menit dari Puskesmas Panji
- 1 menit dari SDIT Anak Insan Panji
- 3 menit dari Pabrik Gula Panji
- 4 menit ke Pasar Panji`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1SeB-vUuyPfKwtYfl9yUBpFFfjPgTm8oK"),
    getDriveImageUrl("https://drive.google.com/open?id=1zT14kBIJ2C4NszP_DtJlmDtR_QIveLaD"),
    getDriveImageUrl("https://drive.google.com/open?id=1y7EleTstN1E3ShjBf-zRmALjC28pTDsF"),
  ],
  endPrice: 206000000,
    tanggalLelang: "2026-12-15",
    batasWaktuLelang: "-",
    jamLelang: "11:00 WIB",
},
  {
  id: "RLI_ELP_0220", // <-- MEGA INTI PERSADA
  title: "AGUNAN LELANG BANGUNAN GUDANG DAN KANTOR",
  isHidden: true,
  type: "Gudang",
  location: "Jl. KH. Abdul Rojak No. 97, Kelurahan Jatiluhur, Kecamatan Jatiasih, Kota Bekasi, Prov. Jawa Barat",
  provinsi: "Jawa Barat",
  kota: "Bekasi",
  landArea: 906,
  buildingArea: 1358,
  certificateType: "SHM",
  description:
  `- 5 menit dari SMPN 47 Kota Bekasi
- 5 menit dari Gereja Santo Servatius
- 6 menit dari Masjid Al Ma'ruf
- 11 menit dari Gerbang Tol Jatiwarna
- 15 menit dari Mitra Keluarga Jatiasih`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1PRpOAaok9lr2yO8teqiP9EvjYJ_DGhuU"),
    getDriveImageUrl("https://drive.google.com/open?id=1i_1_hErJZ5_eTm37RGHruxJGg_Obuuej"),
    getDriveImageUrl("https://drive.google.com/open?id=1epTJLntKNo5oKsOwwsx0dnWGG9MqjPxF"),
    getDriveImageUrl("https://drive.google.com/open?id=1NJ7cR_nmec4CqZZm9KvhkN6hn25mz2C1"),
  ],
  endPrice: 6700000000,
    tanggalLelang: "2026-12-29",
    batasWaktuLelang: "-",
    jamLelang: "10:00 WIB",
},
{
  id: "RLI_ELP_0219", // <-- PT. SAMALINDO
  title: "AGUNAN LELANG RUKO APARTEMEN",
  isHidden: true,
  type: "Apartemen",
  location: "Apartemen Mediterania Palace Residence, Jl. Komplek Kemayoran Blok A1 LT. Ground No. B/or/C, Kel. Kebon Kosong, Kec. Kemayoran, Kota Jakarta Pusat",
  provinsi: "DKI Jakarta",
  kota: "Jakarta Pusat",
  landArea: 0,
  buildingArea: 139.61,
  certificateType: "SHMASRS",
  description:
  `- 3 menit SMK Negeri 21 Jakarta Pusat
- 4 menit dari Pasar Kemayoran
- 6 menit dari PRJ kemayoran Expo
- 8 menit dari pintu gerbang Tol Kemayoran
- 3 menit dari Rumah Sakit Mitra Keluarga Kemayoran`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1yZ_lbnOt-sBu98e7SUU1wvnhGw8wLwhd"),
    getDriveImageUrl("https://drive.google.com/open?id=1R-rU1FLMNz1BoysZPt7U89mfVxVFELzM"),
    getDriveImageUrl("https://drive.google.com/open?id=1VXG3oDBBDVUG_TDMrxvBVDNVfrRelYgh"),
    getDriveImageUrl("https://drive.google.com/open?id=1-z9wr_igdgbLwyeVkEj8WlzNFgfQjW4Q"),
  ],
  endPrice: 2094150000,
  tanggalLelang: "2027-01-12",
  batasWaktuLelang: "-",
      jamLelang: "14:20 WIB",
},
{
  id: "RLI_ELP_0218", // <-- YUNI ANI
  title: "AGUNAN LELANG RUMAH 2 LANTAI",
  isHidden: true,
  type: "Rumah",
  location: "Kandangan Jaya Gang Lebar No. 23 Kel. Kandangan, Kec. Benowo, Kota Surabaya",
  provinsi: "Jawa Timur",
  kota: "Surabaya",
  landArea: 343,
  buildingArea: 349,
  certificateType: "SHM",
  description:
  `- 4 menit dari Grand Pakuwon
- 9 menit dari SMAN 11 Surabaya
- 9 menit dari Food Junction Grand Pakuwon
- 17 menit dari Graha Natura Park
- 17 menit dari Mitra Keluarga Surabaya`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1fKy8VKcLRkjhpCeCuFudVD00EmoaVy-u"),
    getDriveImageUrl("https://drive.google.com/open?id=1lCmmh7SBKzuLcVd9j2EvviiXE9yTAlP9"),
    getDriveImageUrl("https://drive.google.com/open?id=1-mqw0CDMCOR0NNVxH7Q1hZVxJEFcavH1"),
    getDriveImageUrl("https://drive.google.com/open?id=1FnlUe94mBKWWKndIDfhwm_HbEOIW8QIA"),
  ],
  endPrice: 1435000000,
  tanggalLelang: "2026-09-01",
  batasWaktuLelang: "-",
      jamLelang: "10:00 WIB",
},
{
  id: "RLI_ELP_0217", // <-- ZULFITRI NASUTION
  title: "AGUNAN LELANG RUKO DUA LANTAI",
  isHidden: true,
  type: "Ruko",
  location: "Puri Matahari Persada, RT. 001 RW.010, Desa Laladon, Kec. Ciomas, Kab. Bogor, Prov. Jawa Barat",
  provinsi: "Jawa Barat",
  kota: "Bogor",
  landArea: 72,
  buildingArea: 216,
  certificateType: "SHM",
  description:
  `- 2 menit dari Terminal Laladon
- 8 menit dari SMAN 1 Dramaga
- 9 menit dari Hari Hari Dramaga Bogor
- 9 menit dari RS Graha Medika Bogor
- 17 menit dari Akses Tol Borr Arah Barat`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1KmkYKX4DdZSiV1XjedZ5wsMBnbZx1pLH"),
    getDriveImageUrl("https://drive.google.com/open?id=1IbbTYmbj_9xAULU01fquazk7u7z3nvVk"),
    getDriveImageUrl("https://drive.google.com/open?id=1YuYNn-krkXHqF-z8lpx-eg9vAWhrQGU_"),
  ],
  endPrice: 862900000,
   tanggalLelang: "2026-08-31",
    batasWaktuLelang: "-",
    jamLelang: "08:50 WIB",
},
{
  id: "RLI_ELP_0216", // <-- MIYA NOVIANDRI
  title: "AGUNAN LELANG RUMAH TINGGAL",
  isHidden: true,
  type: "Rumah",
  location: "Perumahan Serpong Garden Village Cluster Bougenville Blok B 3 No. 22, Desa Lumpang, Kec. Parung Panjang, Kab. Bogor, Prov. Jawa Barat",
  provinsi: "Jawa Barat",
  kota: "Bogor",
  landArea: 60,
  buildingArea: 30,
  certificateType: "SHM",
  description:
  `- 3 menit dari SDN Lumpang 02
- 6 menit dari Ponpes Lumpang
- 5 menit dari Klinik Harapan Sehat
- 10 menit dari Stasiun Parung Panjang
- 7 menit dari Pasar Modern Sentraland Parung Panjang`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1st3vIQ5qpW-Z7XB9Me8IqdTR3v3cMTSJ"),
    getDriveImageUrl("https://drive.google.com/open?id=1enpzSuLKa3IfabrrGYD3Sol6k6Q7yv50"),
    getDriveImageUrl("https://drive.google.com/open?id=1jaL2Vd5xtN9mrJEsGfHw9DqO0UU1Z8LS"),
    getDriveImageUrl("https://drive.google.com/open?id=1BpHZkV-I5RCdNw-XuCqASWYL_EQBxGkH"),
  ],
  endPrice: 356370000,
  tanggalLelang: "2026-11-26",
  batasWaktuLelang: "-",
      jamLelang: "10:00 WIB",
},
  {
  id: "RLI_ELP_0214", // <-- PT. SUNWAY YASA MANDIRI
  title: "AGUNAN LELANG TANAH KOSONG",
  isHidden: true,
  type: "Tanah",
  location: "Kawasan Industri Mandala Pratama Permai, Desa Cikampek Pusaka, Kec. Cikampek, Kab. Karawang, Prov. Jawa Barat",
  provinsi: "Jawa Barat",
  kota: "Karawang",
  landArea: 25000,
  buildingArea: 0,
  certificateType: "SHGB",
  description:
  `- 5 menit dari SPBU Pertamina 33.413.01 Cikampek
- 8 menit dari Cikampek Mall
- 9 menit dari Stasiun Dawuan
- 10 menit dari RS Helsa Cikampek
- 12 menit dari Gerbang Tol Cikampek`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1FnCYg4G8Z5C-AiSlzzna3B-I9UA6NaAU"),
    getDriveImageUrl("https://drive.google.com/open?id=1cf8oIGqKO5_76pTbDdtwZXxrkz86wBDh"),
    getDriveImageUrl("https://drive.google.com/open?id=1EcWl3-jURMoLhXnx0HDE20IWUOhMbz2d"),
    getDriveImageUrl("https://drive.google.com/open?id=14SBzvEdhVWIFVtaxMcdpIfb-Ic4mumrh"),
    getDriveImageUrl("https://drive.google.com/open?id=19NEqhp2hM2Zf9KqM9Gs81LGZIG8Ouj18"),
    getDriveImageUrl("https://drive.google.com/open?id=1flqFcW9FSxErKGod4EsWN627DWLZSVv5"),
  ],
  endPrice: 24585000000,
    tanggalLelang: "2026-11-19",
    batasWaktuLelang: "-",
    jamLelang: "14:50 WIB",
},
{
  id: "RLI_ELP_0213", // <-- PT. INDONESIA INKUBATOR TEKNOLOGI
  title: "AGUNAN LELANG RUMAH TINGGAL",
  isHidden: true,
  type: "Rumah",
  location: "Jalan H. Saili Blok F No.37, RT.005 RW.05, Kel. Kemanggisan, Kec. Palmerah, Kota Jakarta Barat, Prov. DKI Jakarta",
  provinsi: "DKI Jakarta",
  kota: "Jakarta Barat",
  landArea: 714,
  buildingArea: 583.5,
  certificateType: "SHM",
  description:
  `- 5 menit dari RS TNI Patria
- 6 menit dari Stasiun Palmerah
- 10 menit dari Univ. Bina Nusantara Kampus Anggrek
- 11 menit dari Plaza Senayan Mall
- 12 menit dari Gelora Bung Karno Stadium`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=14d2pJK0lCna_z0xatQ_u1HzZkKIrvH-o"),
    getDriveImageUrl("https://drive.google.com/open?id=1h60gp1RQx4JwmF99QWWjjdHNwD8euY0w"),
    getDriveImageUrl("https://drive.google.com/open?id=14WNUT29bGoM5wr-wU8SAl3lFUF0Ru3_5"),
    getDriveImageUrl("https://drive.google.com/open?id=1bjXdElwUFit_GIUWiyYXsB0ZUBcdyd6H"),
    getDriveImageUrl("https://drive.google.com/open?id=1O3o5-RGxpPk-jjccPcwUiZo5cUY_iwA0"),
  ],
  endPrice: 5800000000,
    tanggalLelang: "2026-12-16",
    batasWaktuLelang: "-",
    jamLelang: "14:20 WIB",
},
{
  id: "RLI_ELP_0212", // <-- KARYONO
  title: "SEGERA LELANG RUMAH TINGGAL",
  isHidden: true,
  type: "Rumah",
  location: "Perumahan Pondok Ungu Permai Sektor V, Jalan Perunggu Blok F.5 No. 18, Kel. Bahagia, Kec. Babelan, Kab. Bekasi, Prov. Jawa Barat",
  provinsi: "Jawa Barat",
  kota: "Bekasi",
  landArea: 72,
  buildingArea: 60,
  certificateType: "SHM",
  description:
  `- 2 menit dari SMAN 3 Babelan
- 5 menit dari Taman Marakas Pondok Ungu
- 5 menit dari Haruma Bay Waterpark Bekasi
- 8 menit dari Pasar Pondok Ungu Permai
- 12 menit dari RS. Taman Harapan Baru`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1RO1-rGd8ji6FPdTbUjR-B6k4alA7TagJ"),
    getDriveImageUrl("https://drive.google.com/open?id=1oglfPcdhMkHmhdXG1BHT7ORfOvAL8VRM"),
    getDriveImageUrl("https://drive.google.com/open?id=1Svh0mfYIfJhVAplFS1HJCcLF1LGCewKO"),
    getDriveImageUrl("https://drive.google.com/open?id=115nlBRzHc2WmRsKrWNa-CeOZIvIsF6TU"),
    getDriveImageUrl("https://drive.google.com/open?id=1Wm0i8polguzVY4Ro8dpQFiFd5-eP2jjW"),
  ],
  endPrice: 388000000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0210", // <-- M. ASNAWI
  title: "AGUNAN LELANG RUMAH TINGGAL",
  isHidden: true,
  type: "Rumah",
  location: "Jl. Dr. Wahidin, Kel. Kepanjenlor, RT.003 RW.003, Kec. Kepanjenkidul, Kota Blitar, Prov. Jawa Timur",
  provinsi: "Jawa Timur",
  kota: "Blitar",
  landArea: 386,
  buildingArea: 1167,
  certificateType: "SHM",
  description:
  `- 2 menit dari Univ. Negeri Malang (Kampus 3)
- 2 menit dari Alun-Alun Kota Blitar
- 3 menit dari RSU Aminah Blitar
- 4 menit dari Blitar Square
- 6 menit dari Stasiun Blitar`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1rmhGrRJGZUucsBiabKPVVlPxrJjQsi5w"),
    getDriveImageUrl("https://drive.google.com/open?id=1Bfq_d22P4iVoDK5eOqoYuceTFMvUvRvU"),
    getDriveImageUrl("https://drive.google.com/open?id=1htZc_VKiPgJGL4GUOf45K1wpk8b8OVNR"),
    getDriveImageUrl("https://drive.google.com/open?id=1Uu07brtYVavnorw259c76og1gp2Ubjzw"),
  ],
  endPrice: 3758000000,
    tanggalLelang: "2026-11-19",
    batasWaktuLelang: "-",
    jamLelang: "10:30 WIB",
},
{
  id: "RLI_ELP_0208", // <-- ETIN SETYO WULAN
  title: "SEGERA LELANG RUMAH TINGGAL",
  isHidden: true,
  type: "Rumah",
  location: "Jalan Raya Surodinawan No. 82, RT.015 RW.004, Kel. Surodinawan, Kec. Prajurit Kulon, Kota Mojokerto, Prov. Jawa Timur",
  provinsi: "Jawa Timur",
  kota: "Mojokerto",
  landArea: 359,
  buildingArea: 123,
  certificateType: "SHM",
  description:
  `- 6 menit dari RSI Sakinah Mojokerto
- 7 menit dari SMAN 1 Sooko Mojokerto
- 8 menit dari Stasiun Mojokerto
- 10 menit dari Alun-Alun Mojokerto
- 12 menit dari Sunrise Mall`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=13vH_rUZRjhcewkilnqneZ-4PYT4HcFGm"),
    getDriveImageUrl("https://drive.google.com/open?id=1dyYbF9VQ1bRAl7HvXUS1ynkz0CMbs1r7"),
    getDriveImageUrl("https://drive.google.com/open?id=1OaZC1VfxEDZcz20PB1IaUfdlxK9iop6F"),
    getDriveImageUrl("https://drive.google.com/open?id=1WJW4O2I3WEygm0oYXJRvxcoHjSLMl9hj"),
  ],
  endPrice: 1982049000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0207", // <-- PT. PETRA INDONESIA GEMILANG
  title: "AGUNAN LELANG TANAH DAN BANGUNAN",
  isHidden: true,
  type: "Tanah",
  location: "Jl. Trans Kalimantan KM 12, Ds. Anjir Serapat Tengah, Kec. Kapuas Timur, Kab. Kapuas, Prov. Kalimantan Tengah",
  provinsi: "Kalimantan Tengah",
  kota: "Kapuas",
  landArea: 12605,
  buildingArea: 834.25,
  certificateType: "SHM",
  description:
  `- 4 menit dari SPBU Pertamina Anjir Pasar
- 4 menit dari SDN 2 Anjir Serapat Tengah
- 6 menit dari Pasar Senin Anjir Serapat
- 9 menit dari Puskesmas Anjir Pasar
- 19 menit dari Jembatan Barito`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1spvWZMtL-YxJY9EgNyWfb3WqTR5jeDPb"),
    getDriveImageUrl("https://drive.google.com/open?id=1TBkpD0GFVzbfC0dBA378EblncafwNtoL"),
    getDriveImageUrl("https://drive.google.com/open?id=1KEALwIAVXniKMUs5QvpdbQLqgSUtQN8k"),
    getDriveImageUrl("https://drive.google.com/open?id=10U759Uh6SiKJggBP_4HojWvvqU4Fof_M"),
    getDriveImageUrl("https://drive.google.com/open?id=1Yz2k0oPklEmn1GGqWJd1tdzBjAWtzwjs"),
    getDriveImageUrl("https://drive.google.com/open?id=13gV7Hs8XoWYAVznulq8PYWw-8HWQQedl"),
  ],
  endPrice: 5443450000,
  tanggalLelang: "2026-11-10",
  batasWaktuLelang: "-",
      jamLelang: "10:30 WIB",
},
  {
  id: "RLI_ELP_0206", // <-- AGUSFATHA YASIN
  title: "AGUNAN LELANG RUMAH TINGGAL",
  isHidden: true,
  type: "Rumah",
  location: "Perumahan Nyiur Melambai III, Jl. Janur Hijau II Blok JJ No. 2, RT/RW. 004/010, Kel. Rawa Badak Utara, Kec. Koja, Kota Jakarta Utara, Prov. DKI Jakarta",
  provinsi: "DKI Jakarta",
  kota: "Jakarta Utara",
  landArea: 134,
  buildingArea: 156,
  certificateType: "SHM",
  description:
  `- 3 menit dari SMPN 173 Jakarta Utara
- 6 menit dari RSUD Tugu Koja
- 11 menit dari Mall Koja
- 15 menit dari Stasiun Tanjung Priuk
- 22 menit dari Jakarta International Stadium (JIS)`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1kYoqdX9XfbfRJFHJeU2eOOdpGmDDowPT"),
    getDriveImageUrl("https://drive.google.com/open?id=1Yx5lVCxlVZBbMjRiHwCGyoStzMRHBbwi"),
    getDriveImageUrl("https://drive.google.com/open?id=16Ee2YCVziVdXLj_PbfaFiKe33aNFEKGU"),
    getDriveImageUrl("https://drive.google.com/open?id=1ryI27s3yiIjk-4Tc_KBV22F7UYVpE9Ne"),
    getDriveImageUrl("https://drive.google.com/open?id=1hvADOB81zrbYdI0Xjm4W8HW1hC7VBZcN"),
    getDriveImageUrl("https://drive.google.com/open?id=1zlL2cICztxnJR96LvExBnUyfAGSyQM-F"),
  ],
  endPrice: 998650350,
    tanggalLelang: "2026-11-24",
    batasWaktuLelang: "-",
    jamLelang: "10:00 WIB",
},
{
  id: "RLI_ELP_0205", // <-- YUDITH FADLICH
  title: "SEGERA LELANG RUMAH TINGGAL",
  isHidden: true,
  type: "Rumah",
  location: "Perum. Cirendeu Permai Blok B/8, Kel. Cirendeu, Kec. Ciputat Timur, Kota Tangerang Selatan, Prov. Banten",
  provinsi: "Banten",
  kota: "Tangerang Selatan",
  landArea: 164,
  buildingArea: 127,
  certificateType: "SHM",
  description:
  `- 4 menit dari Univ. Muhammadiyah Jakarta
- 8 menit dari RS Hermina Ciputat
- 8 menit dari Stasiun MRT Lebak Bulus
- 11 menit dari Cinere Bellevue Mall
- 16 menit dari SMPN 3 Kota Tangerang Selatan`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1lHNCbe2xBGuh-GN6tzqrJ3F1aovDpNjI"),
    getDriveImageUrl("https://drive.google.com/open?id=1432bg6H5jN06Oxeax6clwB8nM-ttkoAx"),
    getDriveImageUrl("https://drive.google.com/open?id=1koXGrsREuP0RLL0MtNKcO31Vp0H8kKhl"),
    getDriveImageUrl("https://drive.google.com/open?id=1ZLpApmo0EcfmWA9_1WMXC9Hjm0YHpICk"),
    getDriveImageUrl("https://drive.google.com/open?id=13NGlwLDAzANVyVE9trgbxe013W9aXckS"),
    getDriveImageUrl("https://drive.google.com/open?id=14jExM7pzbIohqHyv_PkLJ4rAOAY8oZyW"),
  ],
  endPrice: 2539104000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0204", // <-- TANIA NURUL HUDA SYAHAR
  title: "AGUNAN LELANG RUMAH TINGGAL",
  isHidden: true,
  type: "Rumah",
  location: "Perum. Golf Estate Bogor Raya Blok H4 No. 2B, Kel. Sukaraja, Kec. Sukaraja, Kab. Bogor, Prov. Jawa Barat",
  provinsi: "Jawa Barat",
  kota: "Bogor",
  landArea: 160,
  buildingArea: 180,
  certificateType: "SHM",
  description:
  `- 8 menit dari Bogor Aquagame
- 13 menit dari SMPN 18 Bogor
- 13 menit dari Botani Square Mall Bogor
- 14 menit dari Gerbang Tol Sentul Barat
- 17 menit dari RS Mayapada Bogor`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1o5ESro1lmHlRD9OLkjodlo-kU8vSGvFf"),
    getDriveImageUrl("https://drive.google.com/open?id=1qJ60KumKCBHG_aMBuOt1FwCQsneb7Nte"),
    getDriveImageUrl("https://drive.google.com/open?id=1JY91Fz3qXjvPGqnrYIxAnyVuZcjFHNdd"),
    getDriveImageUrl("https://drive.google.com/open?id=14eysnMAstd7-xej0LQoicSIgfXBXxuvW"),
    getDriveImageUrl("https://drive.google.com/open?id=1t6oQBWSLAAbqOL7hNdyirAdsyyeJMv3C"),
  ],
  endPrice: 1893100000,
  tanggalLelang: "2026-09-15",
  batasWaktuLelang: "-",
      jamLelang: "11:50 WIB",
},
{
  id: "RLI_ELP_0203", // <-- PT. PROFIT NIKEL INDONESIA
  title: "AGUNAN LELANG RUMAH TINGGAL",
  isHidden: true,
  type: "Rumah",
  location: "Perumahan Residence One, Cluster Ruby, Jalan Ruby 8 No. 28, Kel. Jalupang, Kec. Serpong Utara, Kota Tangerang Selatan, Prov. Banten",
  provinsi: "Banten",
  kota: "Tangerang Selatan",
  landArea: 114,
  buildingArea: 160,
  certificateType: "SHM",
  description:
  `- 6 menit dari Institut Teknologi Tangerang Selatan
- 11 menit dari RS Columbia Asia BSD
- 15 menit dari (ICE) BSD City
- 15 menit dari The Breeze BSD City
- 17 menit dari Stasiun Rawa Buntu`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=191gPOzO4_E0EbEg-p9LlVBfm7kRAMyb5"),
    getDriveImageUrl("https://drive.google.com/open?id=13P9dyyAvwMjqHnJMExGbLh_Tv5eECoyH"),
    getDriveImageUrl("https://drive.google.com/open?id=1eGnehMAV_5DX-o0y39XDO6OjCm-86JZR"),
    getDriveImageUrl("https://drive.google.com/open?id=1vzWKXBvTkbU7QNa2kBm8gYjAk_gxim6C"),
    getDriveImageUrl("https://drive.google.com/open?id=1JjxPdEdLMTrV9AF-ulJfwbx2IYGesTAQ"),
    getDriveImageUrl("https://drive.google.com/open?id=1mvjKSoPJwJ4gU-mEr9uKvBm48ydn8PXy"),
  ],
  endPrice: 1693000000,
    tanggalLelang: "2026-08-13",
    batasWaktuLelang: "-",
    jamLelang: "09:35 WIB",
},
{
  id: "RLI_ELP_0202", // <-- CV. MITRA MUDA PADAELO
  title: "AGUNAN LELANG RUMAH TINGGAL",
  isHidden: true,
  type: "Rumah",
  location: "Jalan Monumen Emmy Saelan, Kel. Tidung, Kec. Rappocini, Kota Makassar, Prov. Sulawesi Selatan",
  provinsi: "Sulawesi Selatan",
  kota: "Makassar",
  landArea: 473,
  buildingArea: 50625,
  certificateType: "SHM",
  description:
  `- 3 menit dari Univ. Negeri Makassar
- 6 menit dari SMKN 1 Sulawesi Selatan
- 7 menit dari RS. Grestelina
- 10 menit dari Mall Panakkukang
- 22 menit dari Pantai Losari`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1Vhi8mGwx-W1f9oBz8FBnfaX91lMloDWB"),
    getDriveImageUrl("https://drive.google.com/open?id=1C1gIK9EvnEBTV4-kosmNpFucfT8fnwjN"),
    getDriveImageUrl("https://drive.google.com/open?id=1fpNVWONIBdrkzKHdmPVRb9qFn_wTuMbK"),
  ],
  endPrice: 1916187250,
    tanggalLelang: "2026-01-07",
    batasWaktuLelang: "-",
    jamLelang: "08:15 WIB",
},
{
  id: "RLI_ELP_0201", // <-- SISKA MAHESA RANI
  title: "AGUNAN LELANG RUKO",
  isHidden: true,
  type: "Ruko",
  location: "Perumahan Permata Mutiara Maja, Ruko Blok C1 No. 22B, Kel. Curugbadak, Kec. Maja, Kab. Lebak, Prov. Banten",
  provinsi: "Banten",
  kota: "Lebak",
  landArea: 32,
  buildingArea: 30,
  certificateType: "SHM",
  description:
  `- 3 menit dari SMAN 1 Maja
- 7 menit dari Puskesmas DTP Maja
- 7 menit dari Stasiun Maja
- 7 menit dari Pasar Maja
- 11 menit dari SPBU 34.15716`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1MNZBf1kzHLBBbzMVXHmliU90t2NfsEbw"),
    getDriveImageUrl("https://drive.google.com/open?id=1kAww0YGZ_udhlB1ocGPaZQg6z7vs4e6U"),
    getDriveImageUrl("https://drive.google.com/open?id=1XHu1lyWKY4FeMapFyPSy2Dh52ZWt0wGW"),
    getDriveImageUrl("https://drive.google.com/open?id=1SMYg-Oz_2bw_hCqV2gVSRHJ6f4l_LMS-"),
    getDriveImageUrl("https://drive.google.com/open?id=1YDjnsjCJOixYV_Q1GiehtBF70GiIYxwb"),
  ],
  endPrice: 178000000,
    tanggalLelang: "2026-10-20",
    batasWaktuLelang: "-",
    jamLelang: "10:40 WIB",
},
{
  id: "RLI_ELP_0200", // <-- TEMMY KURNIAWAN
  title: "AGUNAN LELANG UNIT APARTEMEN",
  isHidden: true,
  type: "Apartemen",
  location: "Apartemen The Modern Golf Rusunami Tower D (Blue Tower), Lantai 5 Blok BK-05-KE, Kel. Kelapa Indah, Kec. Tangerang, Kota Tangerang, Prov. Banten",
  provinsi: "Banten",
  kota: "Tangerang",
  landArea: 0,
  buildingArea: 3395,
  certificateType: "SHMASRS",
  description:
  `- 3 menit dari RSUD Kota Tangerang
- 3 menit dari Metropolis Town Square
- 10 menit dari Univ. Muhammadiyah Tangerang
- 14 menit dari Gerbang Tol Tangerang 1
- 15 menit dari Stasiun Tangerang`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1Ibm5lceAXKPlFcl_PcE_i4RUhD4__L7O"),
    getDriveImageUrl("https://drive.google.com/open?id=1mE6-kuHEuxumaaP7LR9tc5VeyU2QYlU8"),
    getDriveImageUrl("https://drive.google.com/open?id=1wRlHOgVleAG2b-je1GIhjPXNqEaMqa8U"),
    getDriveImageUrl("https://drive.google.com/open?id=134nYCWIBkiw1qkSPIKj0VxksAAMUkAqr"),
    getDriveImageUrl("https://drive.google.com/open?id=1pHil5gbsJm1Bw29tlOfqV2umyw6Wy6Fu"),
  ],
  endPrice: 222848000,
    tanggalLelang: "2026-12-08",
    batasWaktuLelang: "-",
    jamLelang: "11:15 WIB",
},
{
  id: "RLI_ELP_0199", // <-- HASAN ZAKI ALDJUFRI
  title: "AGUNAN LELANG RUKO",
  isHidden: true,
  type: "Ruko",
  location: "Jalan Sidodadi VIII No. 65, Kel. Sidodadi, Kec. Simokerto, Kota Surabaya, Prov. Jawa Timur",
  provinsi: "Jawa Timur",
  kota: "Surabaya",
  landArea: 148,
  buildingArea: 222,
  certificateType: "SHM",
  description:
  `- 4 menit dari SMPN 44 Surabaya
- 6 menit dari Stasiun Surabaya Kota
- 9 menit dari Kota Tua Surabaya
- 9 menit dari Rumah Sakit Al-Irsyad Surabaya
- 14 menit dari Tunjungan Plaza`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1Zje6G7pgBfcxntLCPGC2SDZWJt4sCrtN"),
    getDriveImageUrl("https://drive.google.com/open?id=1_mFB-biCOSiUoHNkAXgvqDczPltB4qFu"),
    getDriveImageUrl("https://drive.google.com/open?id=16nl_7pb_rzmgl3nRbZAx4J5t8ZpR_GQJ"),
    getDriveImageUrl("https://drive.google.com/open?id=1fsFg79Ay-52wO0olKt-So8vyjIxy9V1y"),
  ],
  endPrice: 784000000,
    tanggalLelang: "2026-11-26",
    batasWaktuLelang: "-",
    jamLelang: "10:20 WIB",
},
{
  id: "RLI_ELP_0198", // <-- FANDI AHMAD
  title: "SEGERA LELANG RUMAH TINGGAL",
  isHidden: true,
  type: "Rumah",
  location: "Perumahan Graha Tirta Asri Blok F.5 No. 3, Kel. Bojong Sempu, Kec. Parung, Kab. Bogor, Prov. Jawa Barat",
  provinsi: "Jawa Barat",
  kota: "Bogor",
  landArea: 72,
  buildingArea: 39,
  certificateType: "SHGB",
  description:
  `- 4 menit dari Pasar Rakyat Kecamatan Ciseeng
- 4 menit dari ASPROSENA Stadium
- 9 menit dari Puskesmas Ciseeng
- 11 menit dari SMAN 1 Parung
- 18 menit dari Politeknik Siber dan Sandi Negara`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1FEoCoK0hqUQLZzGKmY7MDuyFqXr6GErR"),
    getDriveImageUrl("https://drive.google.com/open?id=1kWp5t_FD1Cn-LisjvqW4MbtPWSjvEWon"),
    getDriveImageUrl("https://drive.google.com/open?id=1QoWblAIfJmTZtmkSBeepiu2ABi6VQOhb"),
    getDriveImageUrl("https://drive.google.com/open?id=1KSqSOaIjaUQZxUbsG5WDDoc_2o05hZzZ"),
    getDriveImageUrl("https://drive.google.com/open?id=1Jnpo7wXojqfi90WYjlVztzvaocvlhkQT"),
  ],
  endPrice: 297000000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0196", // <-- ARI HARYONO
  title: "SEGERA LELANG RUMAH TINGGAL",
  isHidden: true,
  type: "Rumah",
  location: "Perumahan Graha Tirta Asri Blok F.6 No. 2, Kel. Bojong Sempu, Kec. Parung, Kab. Bogor, Prov. Jawa Barat",
  provinsi: "Jawa Barat",
  kota: "Bogor",
  landArea: 72,
  buildingArea: 39,
  certificateType: "SHM",
  description:
  `- 4 menit dari Pasar Rakyat Kecamatan Ciseeng
- 4 menit dari ASPROSENA Stadium
- 9 menit dari Puskesmas Ciseeng
- 11 menit dari SMAN 1 Parung
- 18 menit dari Politeknik Siber dan Sandi Negara`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1IelWF_fcbqJfp2gnMxwyTBOv7aX0cs-d"),
    getDriveImageUrl("https://drive.google.com/open?id=1H5xLUaZ9HclMPlr0h8AqkR9teQfCmwNr"),
    getDriveImageUrl("https://drive.google.com/open?id=1MWtN9UI32h1oIsb0Ucj9Tfo2xdFLedWe"),
    getDriveImageUrl("https://drive.google.com/open?id=1Of7xbfk30bnrkcJ6gft1rqV36R0a-ayG"),
    getDriveImageUrl("https://drive.google.com/open?id=1cqBB5m1-uYuhPa4670nQmDtHGqViOLKO"),
  ],
  endPrice: 297000000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
  {
  id: "RLI_ELP_0195", // <-- PT. ANTARA MAS GEMILANG
  title: "AGUNAN LELANG TANAH",
  isHidden: true,
  type: "Tanah",
  location: "Jl. Raya Manyar, Desa Betoyoguci, Kec. Manyar, Kab. Gresik, Prov. Jawa Timur",
  provinsi: "Jawa Timur",
  kota: "Gresik",
  landArea: 26567,
  buildingArea: 0,
  certificateType: "SHM",
  description:
  `- 2 menit dari SPBU Pertamina 54.611.17 Manyar
- 4 menit dari RS Fathma Medika
- 7 menit dari Pasar Sembayat
- 12 menit dari Gerbang Tol Manyar
- 19 menit dari Pelabuhan JIIPE`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1U1aAqYCZYvvMa_Kf9L9niC028XpuSuAY"),
    getDriveImageUrl("https://drive.google.com/open?id=1qmtiMCA5I9Cna7s8iTZur9OzvC7ETm6v"),
    getDriveImageUrl("https://drive.google.com/open?id=1GgseuVM94ig_sNHMHNjmKK8o0PFOsoGR"),
    getDriveImageUrl("https://drive.google.com/open?id=1l8YfqEnH9d6kjmTIE971pkSIhrWLU-_S"),
    getDriveImageUrl("https://drive.google.com/open?id=1YyOQ5EnQ9p0o2B6YxwvhpR1lcuJm_Rk5"),
    getDriveImageUrl("https://drive.google.com/open?id=13Z8Wracnk15owdHYBpgfUpugeYgBRVSV"),
    getDriveImageUrl("https://drive.google.com/open?id=1DZigYzT5nMiI7QxT_K5EwfaVll4_SZJg"),
    getDriveImageUrl("https://drive.google.com/open?id=1d7J1Zj93M0EQjXyjks5zQmFOE_xasE1m"),
    getDriveImageUrl("https://drive.google.com/open?id=1Ea7m0uN7aZVfbV9s5JOFSMcsnF02OFg7"),
  ],
  endPrice: 13612930800,
    tanggalLelang: "2026-07-28",
    batasWaktuLelang: "-",
    jamLelang: "09:30 WIB",
},
{
  id: "RLI_ELP_0193", // <-- ARIEL WINATA
  title: "AGUNAN LELANG RUMAH TINGGAL",
  isHidden: true,
  type: "Rumah",
  location: "Perumahan TNI AL Blok B-1 No. 18, Desa Sugihwaras, Kec. Candi, Kab. Sidoarjo, Prov. Jawa Timur",
  provinsi: "Jawa Timur",
  kota: "Sidoarjo",
  landArea: 180,
  buildingArea: 268,
  certificateType: "SHM",
  description:
  `- 2 menit dari SMPN 3 Candi
- 7 menit dari RS Pusura Candi
- 7 menit dari Pasar Larangan
- 14 menit dari Stasiun Sidoarjo
- 19 menit dari Gerbang Tol Sidoarjo`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=194qjHjB5z3OxzhW7Evxxd6eZPW8McRIq"),
    getDriveImageUrl("https://drive.google.com/open?id=1hbiabFiK8lJ4v8WSgnn9kFRIo4gNMnX5"),
    getDriveImageUrl("https://drive.google.com/open?id=1umcrtZliy13m23yhvqKaDyukCuZrTCGI"),
    getDriveImageUrl("https://drive.google.com/open?id=1PaeX-2cWX_M92k8aAEqW1YC4VUdZHUy7"),
  ],
  endPrice: 635000000,
    tanggalLelang: "2026-09-09",
    batasWaktuLelang: "-",
    jamLelang: "10:30 WIB",
},
  {
  id: "RLI_ELP_0192", // <-- ADE SETIAWAN
  title: "AGUNAN LELANG RUMAH TINGGAL",
  isHidden: true,
  type: "Rumah",
  location: "Jalan Brotowali V Blok B-30 No. 11, Kel. Jurangmangu Barat, Kec. Pondok Aren, Kota Tangerang Selatan, Prov. Banten",
  provinsi: "Banten",
  kota: "Tangerang Selatan",
  landArea: 124,
  buildingArea: 54,
  certificateType: "SHM",
  description:
  `- 13 menit dari Politeknik Keuangan Negara STAN (PKN STAN)
- 19 menit dari RS Mitra Keluarga Bintaro
- 20 menit dari Stasiun Pondok Ranji
- 20 menit dari Bintaro Jaya Xchange Mall
- 22 menit dari Gerbang Tol Pondok Aren 1`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1RNWw9JtDmY9_-rQkCJepKAIeQDpZ9L4I"),
    getDriveImageUrl("https://drive.google.com/open?id=1TJNXgdrpI7v8GtgH_YzYMZwYEgb69pj0"),
    getDriveImageUrl("https://drive.google.com/open?id=10Nu90MHR08qWmUFayVvWvQLEjZW9VICI"),
    getDriveImageUrl("https://drive.google.com/open?id=1TrnWELWE581hOaqt9gX-hbptVxeDWBs_"),
    getDriveImageUrl("https://drive.google.com/open?id=1FQ6e5dHaXbMGfyWZh-KjLupMySVW3aOG"),
    getDriveImageUrl("https://drive.google.com/open?id=1fmN8G9UMWnqFg0ylN8_0-BQltkUkbrX2"),
  ],
  endPrice: 454000000,
    tanggalLelang: "2026-10-08",
    batasWaktuLelang: "-",
    jamLelang: "09:40 WIB",
},
{
  id: "RLI_ELP_0191", // <-- IVANDER ADRIEL WAKANO
  title: "SEGERA LELANG RUMAH TINGGAL",
  isHidden: true,
  type: "Rumah",
  location: "Perumahan Paradise Serpong City 2, Cluster Ecoscape Residence Blok BD.3 No. 19, Desa Gunung Sindur, Kec. Gunung Sindur, Kab. Bogor, Prov. Jawa Barat",
  provinsi: "Jawa Barat",
  kota: "Bogor",
  landArea: 60,
  buildingArea: 56,
  certificateType: "SHM",
  description:
  `- 5 menit dari SMPN 1 Gunung Sindur
- 8 menit dari RS PENA 98
- 6 menit dari Pasar Parungpung Gunungsindur
- 18 menit dari Haruma Bay Waterpark Serpong
- 20 menit dari Univ. Pamulang Kampus 2`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1SJbjBeSYoAsid-oZqzaFIwaKmH8vjPiK"),
    getDriveImageUrl("https://drive.google.com/open?id=1b9mVbKrAVZEq-OM2peQ1xzO6lJVDresa"),
    getDriveImageUrl("https://drive.google.com/open?id=1-_Hm7tIjGUfnivOIY6n-upPpKctnfJ2M"),
    getDriveImageUrl("https://drive.google.com/open?id=1sD4w_RjFLkLApxI6ro9Qk8ZWX5ECYwOr"),
    getDriveImageUrl("https://drive.google.com/open?id=1Ms0TUMhIHlTmgigeTtDXKNDZ19JzKZa5"),
  ],
  endPrice: 749000000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0190", // <-- NINIK SRI WAHYUNI SHM 108
  title: "AGUNAN LELANG RUMAH TINGGAL",
  isHidden: true,
  type: "Rumah",
  location: "Jalan Klepek Utara, RT.09 RW.04, Desa Sukoiber, Kec. Gudo, Kab. Jombang, Prov. Jawa Timur",
  provinsi: "Jawa Timur",
  kota: "Jombang",
  landArea: 820,
  buildingArea: 335,
  certificateType: "SHM",
  description:
  `- 2 menit dari SMPN 1 Gudo
- 4 menit dari Puskesmas Blimbing Gudo
- 4 menit dari Pasar Pahing Gudo
- 7 menit dari Kolam Renang Nuansa Samudra
- 17 menit dari Alun-Alun Jombang`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1Z1HkO4EwVY8xIG-PCXCNnsFauxmssjC2"),
    getDriveImageUrl("https://drive.google.com/open?id=1uz_rQ2R_XDPB8hX-AmvenBStAoPmWq9I"),
    getDriveImageUrl("https://drive.google.com/open?id=1GkL56f7l4yyFkeKUQmdWYu1XTLbeht3m"),
    getDriveImageUrl("https://drive.google.com/open?id=1ae0rRAjcQOoi-s6KnZLefNFQ3tO1O9iB"),
    getDriveImageUrl("https://drive.google.com/open?id=18JMf6WxZJTNtllYJMUGRkV_9OQ1LkZD7"),
    getDriveImageUrl("https://drive.google.com/open?id=1pIS3J-aG8bdB5X3FkMbRSiqmBrh_t8ov"),
    getDriveImageUrl("https://drive.google.com/open?id=1pzcrOGZ6Wx7OotRCcF08BCAeNKrL4SIz"),
  ],
  endPrice: 914600000,
    tanggalLelang: "2026-12-18",
    batasWaktuLelang: "-",
    jamLelang: "09:45 WIB",
},
{
  id: "RLI_ELP_0189", // <-- NINIK SRI WAHYUNI SHM 277
  title: "AGUNAN LELANG RUMAH TINGGAL",
  isHidden: true,
  type: "Rumah",
  location: "Jalan Desa Plumbon Gambang, RT.05 RW.04, Desa Plumbon Gambang, Kec. Gudo, Kab. Jombang, Prov. Jawa Timur",
  provinsi: "Jawa Timur",
  kota: "Jombang",
  landArea: 339,
  buildingArea: 125,
  certificateType: "SHM",
  description:
  `- 1 menit dari Puskesmas Plumbon Gambang Gudo
- 3 menit dari Pasar Pahing Gudo
- 3 menit dari SMKN Gudo
- 14 menit dari Kolam Renang Nuansa Samudra
- 17 menit dari Alun-Alun Jombang`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1Z6Fn9iwGDm-f2ANLWbL-sx4yaGtRjAaC"),
    getDriveImageUrl("https://drive.google.com/open?id=1nR5qbB4luoLXWcPP9UgBDdrf3jBpv9Pm"),
    getDriveImageUrl("https://drive.google.com/open?id=1u3s6fJxJiKk-ZPb2N-usM5t3dfiyF92K"),
  ],
  endPrice: 287100000,
    tanggalLelang: "2026-12-18",
    batasWaktuLelang: "-",
    jamLelang: "09:45 WIB",
},
{
  id: "RLI_ELP_0188", // <-- NINIK SRI WAHYUNI SHM 299
  title: "AGUNAN LELANG RUMAH TINGGAL",
  isHidden: true,
  type: "Rumah",
  location: "Jalan Klepek Kidul, Desa Sukoiber, Kec. Gudo, Kab. Jombang, Prov. Jawa Timur",
  provinsi: "Jawa Timur",
  kota: "Jombang",
  landArea: 827,
  buildingArea: 313,
  certificateType: "SHM",
  description:
  `- 5 menit dari Pasar Pahing Gudo
- 6 menit dari SMKN Gudo
- 6 menit dari Kolam Renang Nuansa Samudra
- 9 menit dari Puskesmas Plumbon Gambang Gudo
- 18 menit dari Alun-Alun Jombang`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1qJDIfhxjZrVuJrK1IRUVJtSCEDEOZ4zX"),
    getDriveImageUrl("https://drive.google.com/open?id=14W6jsBD8FdEVAkZIcTycAVSZeI5cTB1j"),
    getDriveImageUrl("https://drive.google.com/open?id=1uyucjTpFhl8OjBvVQg8hIubl4B8s6zTj"),
    getDriveImageUrl("https://drive.google.com/open?id=1KcZ9aW1BQhvbvUqaYUGjDuFS-ri3Z1ar"),
    getDriveImageUrl("https://drive.google.com/open?id=184vBJ1PaNjqemSlJI_RlQuhWZGwwhh8L"),
    getDriveImageUrl("https://drive.google.com/open?id=1DRp1FTjAwSERjUiAG_-00jvGSCHXfn7l"),
  ],
  endPrice: 945900000,
    tanggalLelang: "2026-12-18",
    batasWaktuLelang: "-",
    jamLelang: "09:45 WIB",
},
{
  id: "RLI_ELP_0187", // <-- PT. TEGUH MANDIRI SENTRATAMA
  title: "AGUNAN LELANG TANAH",
  isHidden: true,
  type: "Tanah",
  location: "Jl. HM. Noerdin Pandji, Kel. Sukajaya, Kec. Sukarami, Kota Palembang, Prov. Sumatera Selatan",
  provinsi: "Sumatera Selatan",
  kota: "Palembang",
  landArea: 7792,
  buildingArea: 0,
  certificateType: "SHGB",
  description:
  `- 2 menit dari Pasar Sukawinatan
- 15 menit dari SMKN 7 Palembang
- 17 menit dari Puskesmas Sukarami Palembang
- 17 menit dari Bandara Internasional Sultan Mahmud Badaruddin II
- 17 menit dari Taman Wisata Alam Punti Kayu`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1nUuC4aspfbIjIQXPJN7dYl_Q7h81rFiL"),
    getDriveImageUrl("https://drive.google.com/open?id=1LpDWK0Kgg4nGmiZJNg_6DWWVXfR-433H"),
    getDriveImageUrl("https://drive.google.com/open?id=1di0ho_UO2WNNftZk40p511z2ypI70Ofq"),
  ],
  endPrice: 16441120000,
    tanggalLelang: "2026-11-26",
    batasWaktuLelang: "-",
    jamLelang: "09:00 WIB",
},
{
  id: "RLI_ELP_0186", // <-- PT. TEGUH MANDIRI SENTRATAMA
  title: "AGUNAN LELANG RUKO",
  isHidden: true,
  type: "Ruko",
  location: "Jl. Kolonel H. Burlian, Kel. Sukabangun (dh. Sukaraja), Kec. Sukarami, Kota Palembang, Prov. Sumatera Selatan",
  provinsi: "Sumatera Selatan",
  kota: "Palembang",
  landArea: 140,
  buildingArea: 160,
  certificateType: "SHM",
  description:
  `- 5 menit dari RSUD Siti Fatimah Az-Zahra
- 9 menit dari SDN 157 Palembang
- 12 menit dari Palembang Square
- 14 menit dari UIN Raden Fatah Palembang
- 19 menit dari Alun - Alun Palembang`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1OHUwjkXmrNllawPqBuM3qxJZ2wHHU1xM"),
    getDriveImageUrl("https://drive.google.com/open?id=1H3dhCavIH7UMbM-jaX8DkJsxu8S6mlb9"),
    getDriveImageUrl("https://drive.google.com/open?id=1lksDlYRirwU5wm4hbLMFrNDA7WMTw7tB"),
    getDriveImageUrl("https://drive.google.com/open?id=1-pOrFTNCy9hnZwFI12QSVE1S6UTMUGsX"),
  ],
  endPrice: 1776960000,
    tanggalLelang: "2026-10-10",
    batasWaktuLelang: "-",
    jamLelang: "11:45 WIB",
},
{
  id: "RLI_ELP_0185", // <-- PT. TEGUH MANDIRI SENTRATAMA
  title: "SEGERA LELANG MESS & WORKSHOP",
  isHidden: true,
  type: "Ruko",
  location: "Jl. Letkol Moehsin Syamsuddin, Kel. Sukajaya, Kec. Sukarami, Kota Palembang, Prov. Sumatera Selatan",
  provinsi: "Sumatera Selatan",
  kota: "Palembang",
  landArea: 900,
  buildingArea: 310,
  certificateType: "SHM",
  description:
  `- 1 menit dari Pasar Sukawinatan
- 6 menit dari SMA Plus Negeri 17 Palembang
- 13 menit dari RSUD Siti Fatimah Az-Zahra
- 16 menit dari Bandara Internasional Sultan Mahmud Badaruddin II
- 18 menit dari UIN Raden Fatah Palembang`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1Q0fy-5uRIjeCEtJNc5r4ynf9FpQvYyun"),
    getDriveImageUrl("https://drive.google.com/open?id=1wOaNb195TwYLCH9Ot-T1ZRR2tDCRAp7x"),
    getDriveImageUrl("https://drive.google.com/open?id=1aQv5IwXT64SAa6KGK_JiTZij-sHKplBq"),
  ],
  endPrice: 1493190000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0182", // <-- TITIK INDRAWATI
  title: "AGUNAN LELANG RUMAH TINGGAL",
  isHidden: true,
  type: "Rumah",
  location: "Jalan Raya Bungah Dukun, Desa Masangan, Kec. Bungah, Kab. Gresik, Prov. Jawa Timur",
  provinsi: "Jawa Timur",
  kota: "Gresik",
  landArea: 801,
  buildingArea: 485,
  certificateType: "SHM",
  description:
  `- 1 menit dari RSI Mabarrot MWC NU Bungah
- 7 menit dari Pasar Sembayat
- 15 menit dari SMAN 1 Sidayu
- 17 menit dari Alun Alun Sidayu
- 19 menit dari Tugu Perbatasan Gresik-Lamongan`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1PSMMkM1RkSzArGBX0pW1Hz9zX1GCsQ-k"),
    getDriveImageUrl("https://drive.google.com/open?id=1evdM4RE4v31Pw7nLZutapL8NGHTyk5Av"),
    getDriveImageUrl("https://drive.google.com/open?id=1nnt1lJZYOl3c-AnWhf-4tYesEmwH7AGn"),
    getDriveImageUrl("https://drive.google.com/open?id=1Svp_7MSi1sfPqZIDniS94lez23_a9Tlp"),
    getDriveImageUrl("https://drive.google.com/open?id=1w9XqsfeydH2EmkD9SHVp--tGIjZ2yAWh"),
    getDriveImageUrl("https://drive.google.com/open?id=1Lx77Mitf34QUt-1ldOiCD5dmuDHxyFmY"),
  ],
  endPrice: 1704660000,
    tanggalLelang: "2026-10-13",
    batasWaktuLelang: "-",
    jamLelang: "09:35 WIB",
},
{
  id: "RLI_ELP_0181", // <-- TAUFIQ
  title: "AGUNAN LELANG RUMAH TINGGAL",
  isHidden: true,
  type: "Rumah",
  location: "Jalan KH. Ismail, Desa Gemekan, Kec. Sooko, Kab. Mojokerto, Prov. Jawa Timur",
  provinsi: "Jawa Timur",
  kota: "Mojokerto",
  landArea: 468,
  buildingArea: 248,
  certificateType: "SHM",
  description:
  `- 3 menit dari RS Dian Husada Mojokerto
- 6 menit dari Waterland Mojokerto
- 8 menit dari SMAN 1 Sooko Mojokerto
- 15 menit dari Candi Tikus
- 18 menit dari Pasar Tanjung Anyar`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1-9X2nr4ItfT3-tfAnmeDWYM77nZ1J8Sp"),
    getDriveImageUrl("https://drive.google.com/open?id=1T3bf5m7NQUkFA3fD9gzkiUxf3NOU8Vm_"),
    getDriveImageUrl("https://drive.google.com/open?id=1jA44HR42bJdIiLa4ZvJ2p5u2rPz_wa_u"),
    getDriveImageUrl("https://drive.google.com/open?id=1rL4vLJwdr-0IXiRb7eIxpt9xY8h51oe9"),
    getDriveImageUrl("https://drive.google.com/open?id=1JPekPuSWteBl4v7YfPMbI0JKBx7zE2Df"),
  ],
  endPrice: 876900000,
    tanggalLelang: "2027-01-14",
    batasWaktuLelang: "-",
    jamLelang: "10:00 WIB",
},
{
  id: "RLI_ELP_0179", // <-- CHARLIE
  title: "SEGERA LELANG RUMAH TINGGAL",
  isHidden: true,
  type: "Rumah",
  location: "Perumahan Alam Tirta Lestari, Jl. Jayawijaya I Blok C1 No. 19, RT.12 RW.14, Desa Pagelaran, Kec. Ciomas, Kab. Bogor, Prov. Jawa Barat",
  provinsi: "Jawa Barat",
  kota: "Bogor",
  landArea: 60,
  buildingArea: 36,
  certificateType: "SHM",
  description:
  `- 3 menit dari Zam Zam Tirta Waterpark
- 7 menit dari Puskesmas Ciapus
- 9 menit dari SMAN 1 Ciomas
- 9 menit dari Pasar Ciomas
- 17 menit dari Halte Gunung Batu`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1vMAVd3JLgoNWac_tgEvTDiAoSkMH429s"),
    getDriveImageUrl("https://drive.google.com/open?id=119IrE7AGbfo02d3FcL83PWK6aWoUB1Wj"),
    getDriveImageUrl("https://drive.google.com/open?id=1kBo0k9Ds0dqtpqBHZBbO1Y8iy_Ss59fc"),
    getDriveImageUrl("https://drive.google.com/open?id=1hs0Gb-tMJ7UKoEQ-SzCakT5-u-GeDbS5"),
    getDriveImageUrl("https://drive.google.com/open?id=1VS-7mtSc2WKTaPCCCocaRV6jbBdFryA2"),
  ],
  endPrice: 225600000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0178", // <-- FERRY FIRDHAUS
  title: "SEGERA LELANG RUMAH TINGGAL",
  isHidden: true,
  type: "Rumah",
  location: "Perumahan D Cimanggu Hills, Blok B No. 02, Kel. Mekarwangi, Kec. Tanah Sareal, Kota Bogor, Prov. Jawa Barat",
  provinsi: "Jawa Barat",
  kota: "Bogor",
  landArea: 87,
  buildingArea: 51,
  certificateType: "SHM",
  description:
  `- 5 menit dari Marcopolo Water Adventure
- 11 menit dari Akses tol Borr arah Barat
- 12 menit dari Bogor Great Mall
- 12 menit dari RS Hermina Bogor
- 13 menit dari SMAN 2 Bogor`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1zYfi8gS1heEZcAPHqwET3PasaUhkla5G"),
    getDriveImageUrl("https://drive.google.com/open?id=1rxjTprBGI3y7lCuwZyfjV4CBPx6DfqDn"),
    getDriveImageUrl("https://drive.google.com/open?id=1_PBpXjUwIIK6P6nlUDvP6uxWg7AKiTfT"),
    getDriveImageUrl("https://drive.google.com/open?id=1yMEYSurXZ8GQdf3fbCDYZhO5JAAX_Wik"),
    getDriveImageUrl("https://drive.google.com/open?id=1GNATByFg4njJvH2bc-f5YOxFTvupbBFn"),
  ],
  endPrice: 484200000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0177", // <-- ICHWAN FAUZY
  title: "SEGERA LELANG RUMAH TINGGAL",
  isHidden: true,
  type: "Rumah",
  location: "Perumahan Geriya Selaras Blok B6 No. 09, Desa Bojong Jengkol, Kec. Ciampea, Kab. Bogor, Prov. Jawa Barat",
  provinsi: "Jawa Barat",
  kota: "Bogor",
  landArea: 72,
  buildingArea: 36,
  certificateType: "SHM",
  description:
  `- 15 menit dari IPB Darmaga
- 15 menit dari Pasar Ciampea Baru
- 18 menit dari Klinik dr. Suhendra Medika Cihideung
- 20 menit dari Puncak Lalana
- 20 menit dari SMAN 1 Ciampea`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=10lBTNxEo2ISIyC-RdIzXio4Zcvg85zGq"),
    getDriveImageUrl("https://drive.google.com/open?id=12gcXrCBac7gLDolW78u0hQsR0Jn7qS4y"),
    getDriveImageUrl("https://drive.google.com/open?id=1cG5w3Zy_84tP9bLW5eZirHjKZ2HKmhzf"),
    getDriveImageUrl("https://drive.google.com/open?id=1xsUGW9FZy3wP0KdzaZJD7WumhXWXqvhs"),
    getDriveImageUrl("https://drive.google.com/open?id=1Jz7tAattiSjaY0CpFma7Fs6iU0cWGyEY"),
  ],
  endPrice: 532800000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0176", // <-- IRFAI RIZAL FAHRURI
  title: "SEGERA LELANG RUMAH TINGGAL",
  isHidden: true,
  type: "Rumah",
  location: "Perumahan Panorama Bali Residence Blok F-1 No.03, Desa Putat Nutug, Kec. Ciseeng, Kab. Bogor, Prov. Jawa Barat",
  provinsi: "Jawa Barat",
  kota: "Bogor",
  landArea: 90,
  buildingArea: 50,
  certificateType: "SHM",
  description:
  `- 4 menit dari Lembah Cisadane
- 6 menit dari Politeknik Siber dan Sandi Negara
- 10 menit dari Puskesmas Ciseeng
- 16 menit dari Pasar Rakyat Kecamatan Ciseeng
- 20 menit dari SMAN 1 Parung`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1BRGy9JIb8FG-fBAcCouawHvcdqi7YwMw"),
    getDriveImageUrl("https://drive.google.com/open?id=189wBdiRS76rOpmM2blDXTmpbUe56XZay"),
    getDriveImageUrl("https://drive.google.com/open?id=1k_mU7jujbeuWHFzvl-b-KxIJKWYyk3qj"),
    getDriveImageUrl("https://drive.google.com/open?id=1aCAXjMxGpLBDU4IzxRXd3DG7LvC4Pg53"),
    getDriveImageUrl("https://drive.google.com/open?id=13JiRoCDsFaIt7d34jw8VLn1Ax-LJNNbe"),
    getDriveImageUrl("https://drive.google.com/open?id=1DBhwnexnAO5vQYxT0FWcmB_EmnU4bwoK"),
  ],
  endPrice: 467000000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0175", // <-- AKBAR PRAWIRA SAMUDERA
  title: "AGUNAN LELANG RUMAH TINGGAL",
  isHidden: true,
  type: "Rumah",
  location: "Jalan Rawa Selatan 1 No. 6, RT.003 RW.004, Kel. Kampung Rawa, Kec. Johar Baru, Kota Jakarta Pusat, Prov. DKI Jakarta",
  provinsi: "DKI Jakarta",
  kota: "Jakarta Pusat",
  landArea: 63,
  buildingArea: 50,
  certificateType: "SHM",
  description:
  `- 6 menit dari Stasiun Gang Sentiong
- 6 menit dari SMPN 156 Jakarta
- 6 menit dari RSUD Johar Baru
- 14 menit dari Mal Atrium Senen
- 15 menit dari Taman Ismail Marzuki`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=19wMmkAF1QRgMHcFawW-I_RQHcuLY3uh_"),
    getDriveImageUrl("https://drive.google.com/open?id=1BrgINfKPTtO88xVVWl2fPB06I4lZfIb9"),
    getDriveImageUrl("https://drive.google.com/open?id=14YXa8DTD1IKwmn32G2-JnGRCs3OJ0dFY"),
  ],
  endPrice: 345660000,
    tanggalLelang: "2026-11-26",
    batasWaktuLelang: "-",
    jamLelang: "10:45 WIB",
},
  {
  id: "RLI_ELP_0174", // <-- PT. ANDALAN TRANSPORT INDONESIA
  title: "AGUNAN LELANG RUMAH TINGGAL",
  isHidden: true,
  type: "Rumah",
  location: "Komp. Griya Selabumi Indah Blok H No. 8, Kel. Sriwidari, Kec. Gunung Puyuh, Kota Sukabumi, Prov. Jawa Barat",
  provinsi: "Jawa Barat",
  kota: "Sukabumi",
  landArea: 167,
  buildingArea: 2053,
  certificateType: "SHM",
  description:
  `- 7 menit dari SMAN 2 Kota Sukabumi
- 10 menit dari Citimall Sukabumi
- 13 menit dari Alun-Alun Kota Sukabumi
- 16 menit dari Stasiun Sukabumi
- 19 menit dari RS Betha Medika`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1JIMoGtIHhBDVPkcgbQeflIVGXpDMIxcV"),
    getDriveImageUrl("https://drive.google.com/open?id=1WshrB8FbjdEQAKZJjKa0pt-F6l1ru00k"),
    getDriveImageUrl("https://drive.google.com/open?id=1-Y2DZ3Q4O3GcH2ElxVtv3HXuJJuyfHDa"),
    getDriveImageUrl("https://drive.google.com/open?id=16qIWJjmOiOIQoQGTsyySDdfg8-24YMJ6"),
    getDriveImageUrl("https://drive.google.com/open?id=14y9niXOogizROd8Y58NLvakEVVyNYGH_"),
    getDriveImageUrl("https://drive.google.com/open?id=15oDByKlyRBjZNv0mRbU5r8lYArNwTB4H"),
  ],
  endPrice: 1039000000,
  tanggalLelang: "2026-10-21",
  batasWaktuLelang: "-",
  jamLelang: "10:30 WIB",
},
{
  id: "RLI_ELP_0173", // <-- LAUW SWIE NGIT
  title: "AGUNAN LELANG TANAH",
  isHidden: true,
  type: "Tanah",
  location: "Jalan Raya Mataram – Tanjung, Desa Sokong, Kec. Tanjung, Kab. Lombok Utara, Prov. Nusa Tenggara Barat",
  provinsi: "Nusa Tenggara Barat",
  kota: "Lombok Utara",
  landArea: 7320,
  buildingArea: 0,
  certificateType: "SHM",
  description:
  `- 1 menit dari Jalan Raya Mataram-Tanjung
- 3 menit dari Pantai Impos
- 3 menit dari SMAN 1 Tanjung
- 5 menit dari Pasar Tanjung
- 6 menit dari RSUD Kabupaten Lombok Utara`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1NoWDnU5DkflMUColX9S4j24pkFyoZmSR"),
    getDriveImageUrl("https://drive.google.com/open?id=1TMibycB8iKohrSojvAC1Xc5dGRygDo6F"),
    getDriveImageUrl("https://drive.google.com/open?id=1i8SN9dfvyA--o_BXKK_uyHR6yjgPksg3"),
    getDriveImageUrl("https://drive.google.com/open?id=1i71iLQ4eAjMjm1-Zn8hBmI0gmc9nPy05"),
    getDriveImageUrl("https://drive.google.com/open?id=1pzcsLt8WRKGtOPLC6nWZqf9OLwL5Algp"),
  ],
  endPrice: 4026000000,
    tanggalLelang: "2026-08-27",
    batasWaktuLelang: "-",
    jamLelang: "09:00 WIB",
},
  {
  id: "RLI_ELP_0172", // <-- ALVIAN KUSUMA WIJAYA
  title: "AGUNAN LELANG RUMAH TINGGAL",
  isHidden: true,
  type: "Rumah",
  location: "Jl. Simo Magerejo I/10, RT.001 RW.001, Kel. Simomulyo, Kec. Sukomanunggal, Kota Surabaya, Prov. Jawa Timur",
  provinsi: "Jawa Timur",
  kota: "Surabaya",
  landArea: 129,
  buildingArea: 123,
  certificateType: "SHM",
  description:
  `- 10 menit dari Tunjungan Plaza
- 13 menit dari Univ. Wijaya Kusuma Surabaya
- 14 menit dari Lapangan Thor
- 14 menit dari Gerbang Tol Banyu Urip
- 17 menit dari RS Mitra Keluarga Surabaya`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1TIBpUO1q7d9Erycxnru6jLHyqjMNgpKr"),
    getDriveImageUrl("https://drive.google.com/open?id=19apkrXMV0kmkgbJXnxanrO6UrEZ9LBA5"),
    getDriveImageUrl("https://drive.google.com/open?id=1W2jXwmA5GoH4EHSsGRC4Pxui6zxryWT_"),
  ],
  endPrice: 699052000,
    tanggalLelang: "2026-10-13",
    batasWaktuLelang: "-",
    jamLelang: "10:05 WIB",
},
  {
  id: "RLI_ELP_0170", // <-- JUALI
  title: "AGUNAN LELANG RUMAH TINGGAL",
  isHidden: true,
  type: "Rumah",
  location: "Jl. Pulo Wonokromo No. 218, Kel. Wonokromo, Kec. Wonokromo, Kota Surabaya, Prov. Jawa Timur",
  provinsi: "Jawa Timur",
  kota: "Surabaya",
  landArea: 184,
  buildingArea: 133,
  certificateType: "SHM",
  description:
  `- 3 menit dari Puskesmas Wonokromo
- 4 menit dari Royal Plaza
- 7 menit dari Stasiun Wonokromo
- 8 menit dari Univ. Negeri Surabaya - Kampus 1
- 9 menit dari Taman Bungkul`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1k7srWS32DhKiY9ju9C2Xv8vSVLBXrtS7"),
    getDriveImageUrl("https://drive.google.com/open?id=1MQYqKKeCjjvHKWsuc4fAtbTY9ME8pNqO"),
    getDriveImageUrl("https://drive.google.com/open?id=1IVcpXQehbsCIoOMOSvkwOieIf651d0qT"),
    getDriveImageUrl("https://drive.google.com/open?id=1cSb1eRLYD-gaPEzTBP-FDNdR1fLjL-AJ"),
    getDriveImageUrl("https://drive.google.com/open?id=1VoI_3eBL4n5B7woYAPPyEe7wuQ__SKat"),
  ],
  endPrice: 931400000,
    tanggalLelang: "2026-11-25",
    batasWaktuLelang: "-",
    jamLelang: "09:20 WIB",
},
{
  id: "RLI_ELP_0169", // <-- NURUL QOMARIYAH
  title: "AGUNAN LELANG RUMAH TINGGAL",
  isHidden: true,
  type: "Rumah",
  location: "Jl. Karangrejo IV No. 30B, Kel. Wonokromo, Kec. Wonokromo, Kota Surabaya, Prov. Jawa Timur",
  provinsi: "Jawa Timur",
  kota: "Surabaya",
  landArea: 125,
  buildingArea: 202,
  certificateType: "SHGB",
  description:
  `- 2 menit dari Puskesmas Wonokromo
- 5 menit dari Royal Plaza
- 9 menit dari Stasiun Wonokromo
- 9 menit dari Univ. Negeri Surabaya - Kampus 1
- 10 menit dari Taman Bungkul`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1wtmTGpSi9EVQDJjv_ASnDyfD1Awb4TfI"),
    getDriveImageUrl("https://drive.google.com/open?id=1x6atzU1y4aJYg8GH2Tyae5b9h9Yhxx-u"),
    getDriveImageUrl("https://drive.google.com/open?id=1N3KzzsuJhagGasK8OhMqnPDaUbK8ds6N"),
    getDriveImageUrl("https://drive.google.com/open?id=1x3mMUhPn7V_oJX1b3DsTOdCLtqMUTQ1g"),
    getDriveImageUrl("https://drive.google.com/open?id=1xRVTKK3q4xpds9kBj7xMq0oggrBH23Fu"),
    getDriveImageUrl("https://drive.google.com/open?id=1TGLo-nPOc7xlnaRvXEkIeAxvmZ0HqglZ"),
  ],
  endPrice: 894000000,
  tanggalLelang: "2026-08-13",
  batasWaktuLelang: "-",
      jamLelang: "09:20 WIB",
},
{
  id: "RLI_ELP_0168", // <-- SYAIFUDIN ARIEF FIRMANSYAH
  title: "SEGERA LELANG TANAH DAN BANGUNAN",
  isHidden: true,
  type: "Tanah",
  location: "Dusun Yitnan, RT.004 RW.001, Desa Tlogosari, Kec. Tutur, Kab. Pasuruan, Prov. Jawa Timur",
  provinsi: "Jawa Timur",
  kota: "Pasuruan",
  landArea: 1031,
  buildingArea: 887,
  certificateType: "SHM",
  description:
  `- 5 menit dari Puncak Tunggangan
- 8 menit dari Pasar Besar Nongkojajar
- 8 menit dari SDN Gerbo IV
- 9 menit dari Puskesmas Nongkojajar
- 9 menit dari Wisata Alam Gunung Gendis`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1L8--YDUKlBp72vDu30VAa_BCW49IfJbm"),
    getDriveImageUrl("https://drive.google.com/open?id=18McHg_xDnJT5b27FwmOBPkrybTXeLfj0"),
    getDriveImageUrl("https://drive.google.com/open?id=1n7WYCPf459Np6oajl_sgxFDMCxUiFLol"),
    getDriveImageUrl("https://drive.google.com/open?id=13w6Jq_cLIlhwaDNjpZ5EKtzdva05BFSN"),
    getDriveImageUrl("https://drive.google.com/open?id=1ZckeQ_H-Rek4yMBqjj9HW2PqTuSHLBn-"),
    getDriveImageUrl("https://drive.google.com/open?id=1GBkXHRfjtqv3aJMr9W0Nn6hcUfWWGdav"),
    getDriveImageUrl("https://drive.google.com/open?id=1gxdi2-CR23kwUUp8XjRFQDoWinSiNfQf"),
    getDriveImageUrl("https://drive.google.com/open?id=19QGK9gkGzTuuy9AO0UKocSJxw7lI3Cps"),
    getDriveImageUrl("https://drive.google.com/open?id=1vceOSNFdQi-J_NiNFXxvAysD-dHjY3ao"),
  ],
  endPrice: 347000000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0167", // <-- ACHMAD ADZIR FATAH
  title: "AGUNAN LELANG TOKO",
  isHidden: true,
  type: "Ruko",
  location: "Jl. Sultan Agung No. 8, Kel. Kepanjen, Kec. Kepanjen, Kab. Malang, Prov. Jawa Timur",
  provinsi: "Jawa Timur",
  kota: "Malang",
  landArea: 137,
  buildingArea: 238,
  certificateType: "SHM",
  description:
  `- 2 menit dari Stasiun Kepanjen
- 3 menit dari SMAN 1 Kepanjen
- 4 menit dari RSUD Kanjuruhan Kota Kepanjen
- 4 menit dari Pasar Besar Kepanjen
- 7 menit dari Universitas Kepanjen`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1K5kkhY3J_lHJpVCrc1M1BkPmit3NImlC"),
    getDriveImageUrl("https://drive.google.com/open?id=1LQYAe77n6JnYoNX02rwUDzQ7iTXNY1PX"),
    getDriveImageUrl("https://drive.google.com/open?id=188MqESS7W5tewDfhtPwERdwyfbXHSfaM"),
    getDriveImageUrl("https://drive.google.com/open?id=1KpGRvMkTqCfQqhhEzXG6vlfdT4FvwQD5"),
    getDriveImageUrl("https://drive.google.com/open?id=1dsBKnrZaZteS7RtF2_6z3lBWXnDKOTUR"),
    getDriveImageUrl("https://drive.google.com/open?id=1ZUqhDIuA8KYE7u1Ocv9u7y8guxdlCtbS"),
    getDriveImageUrl("https://drive.google.com/open?id=1hhV9SmhShpcOGXK_rjKWJ8mEQpsfZovg"),
    getDriveImageUrl("https://drive.google.com/open?id=1T88o_HTG3tpMBFFFl5PoGYOAuMMCjJvQ"),
    getDriveImageUrl("https://drive.google.com/open?id=1n4vT4IwjgwktkcrU9_bEZe9bRuMEmU2o"),
  ],
  endPrice: 13000000000,
    tanggalLelang: "2026-08-19",
    batasWaktuLelang: "-",
    jamLelang: "14:00 WIB",
},
{
  id: "RLI_ELP_0165", // <-- ISYANTI
  title: "SEGERA LELANG RUMAH TINGGAL",
  isHidden: true,
  type: "Rumah",
  location: "Jl. Raya Sudimoro, RT.014 RW.004, Desa Sudimoro, Kec. Bululawang, Kab. Malang, Prov. Jawa Timur",
  provinsi: "Jawa Timur",
  kota: "Malang",
  landArea: 198,
  buildingArea: 107,
  certificateType: "SHM",
  description:
  `- 1 menit dari Wisata Pemandian "Sumber Alam"
- 12 menit dari Univ. Modern Al Rifa'ie Indonesia
- 13 menit dari SMAN 1 Gondanglegi
- 13 menit dari RSU Wajak Husada
- 18 menit dari Pasar Wajak`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1PZplRhyQTQakq3dBiRkf42y7EaFrv3df"),
    getDriveImageUrl("https://drive.google.com/open?id=1f_ndIBxm2GVKV52wYDKyZMjhxqKZciOb"),
    getDriveImageUrl("https://drive.google.com/open?id=1FHS1HtOKc9rAI_1qAMCyC-FVjnat3Qke"),
    getDriveImageUrl("https://drive.google.com/open?id=1qnHUh7I60-sO7383VRE4NlFhMIjUSDlG"),
    getDriveImageUrl("https://drive.google.com/open?id=1_UaNF7dNzPqNXUJFpc82ewBuGEVJqXWt"),
    getDriveImageUrl("https://drive.google.com/open?id=1-TVloFbmBoQfO7Xh-LwjbkHlqcx3WAsg"),
  ],
  endPrice: 340700000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0164", // <-- EKA WAHYUDIANTO
  title: "AGUNAN LELANG RUMAH TINGGAL",
  isHidden: true,
  type: "Rumah",
  location: "Jl. Dusun Kembangan, RT.04 RW.02, Desa Kembangsri, Kec. Ngoro, Kab. Mojokerto, Prov. Jawa Timur",
  provinsi: "Jawa Timur",
  kota: "Mojokerto",
  landArea: 314,
  buildingArea: 250,
  certificateType: "SHM",
  description:
  `- 1 menit dari Alun Alun Ngoro Mojokerto
- 2 menit dari SDN Sedati II
- 5 menit dari RS Dharma Husada
- 13 menit dari Pasar Krembung
- 15 menit dari Bumi Perkemahan Tanjek Wagir`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1D0bSrVDR-LK5Obvr2Im2vR-G91Udlsfy"),
    getDriveImageUrl("https://drive.google.com/open?id=1Ri2wc5R4BdxxJq9ESsqwKz3EkHJp1zD6"),
    getDriveImageUrl("https://drive.google.com/open?id=1lh54x3vRXL5r1m2KA_eGKRvFENZGp9SM"),
    getDriveImageUrl("https://drive.google.com/open?id=187yM_zMfvAip9t_lR16iWymxRPTR0BqA"),
    getDriveImageUrl("https://drive.google.com/open?id=1W-Ru7CvWeRxtkAnBZh3QKHcGan6D0Khi"),
    getDriveImageUrl("https://drive.google.com/open?id=1kILwr4bqGtKOqV7oNw_TnuOB9Vt286nD"),
  ],
  endPrice: 697800000,
    tanggalLelang: "2026-11-10",
    batasWaktuLelang: "-",
    jamLelang: "10:00 WIB",
},
{
  id: "RLI_ELP_0163", // <-- ASET BNI (MALANG)
  title: "AGUNAN LELANG TANAH KOSONG",
  isHidden: true,
  type: "Tanah",
  location: "Jalan Terusan Yonkav, Desa Ardimulyo, Dusun Gembolo RT.02 RW.04, Desa Ardimulyo, Kec. Singosari, Kab. Malang, Jawa Timur",
  provinsi: "Jawa Timur",
  kota: "Malang",
  landArea: 12140,
  buildingArea: 0,
  certificateType: "SHGB",
  description:
  `- 5 menit dari SMPN 1 Singosari Malang
- 7 menit dari RS Lawang Medika
- 7 menit dari Gerbang Tol Lawang
- 8 menit dari Pasar Singosari
- 10 menit dari Singosari`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1DFbnsNNlW6lDpuMTzxwNVJV1HwhRhjGp"),
    getDriveImageUrl("https://drive.google.com/open?id=1R3MFELHMUTiaCE3ZzWW8KGe1cGO4WBgO"),
    getDriveImageUrl("https://drive.google.com/open?id=1rtbiWJwEedXnQifOz6YHhv-fPvA-i0K8"),
    getDriveImageUrl("https://drive.google.com/open?id=1yhantlaBIMWKAKrfYGRV40Dk2EFDIuku"),
    getDriveImageUrl("https://drive.google.com/open?id=115zZuX_krO4zwPtzqxYUYw8bErnTphfZ")
  ],
  endPrice: 19424000000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0162", // <-- ASET BNI (KEMANGGISAN, PALMERAH)
  title: "AGUNAN LELANG RUMAH TINGGAL",
  isHidden: true,
  type: "Rumah",
  location: "Jalan H. Saili Blok F No. 37, RT. 005 RW. 005, Kel. Kemanggisan, Kec. Palmerah, Kota Jakarta Barat",
  provinsi: "DKI Jakarta",
  kota: "Jakarta Barat",
  landArea: 714,
  buildingArea: 555,
  certificateType: "SHM",
  description:
  `- 4 menit dari Gerbang Tol Slipi 1
- 4 menit dari RS Patria IKKT
- 9 menit dari Stasiun Palmerah
- 10 menit dari Universitas Bina Nusantara Kampus Anggrek
- 13 menit dari Central Park Mall`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1t7OHk7snLP8lmi2jnaSvnPXPVYomFJc7"),
    getDriveImageUrl("https://drive.google.com/open?id=1r0-HD_jFIPU9d6nX12uytaQfc3GAPw8F"),
    getDriveImageUrl("https://drive.google.com/open?id=1zw-0Jv5cYZUWdBhlQrTsG7-Bcqhj7Lfq"),
    getDriveImageUrl("https://drive.google.com/open?id=1yPdhEUC2_6HSJ8MOeOwEQELtazYJKe1i"),
    getDriveImageUrl("https://drive.google.com/open?id=1416AVZoPM8VIoPzQQDXWfkIMvjtgbe0i")
  ],
  endPrice: 7100000000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0161", // <-- ASET BNI (KEBON JERUK, JAKBAR)
  title: "AGUNAN LELANG RUKO",
  isHidden: true,
  type: "Ruko",
  location: "Jl Raya Kebayoran Lama No. 17 ABC, Kel. Sukabumi Selatan, Kec. Kebon Jeruk, Jakarta Barat",
  provinsi: "DKI Jakarta",
  kota: "Jakarta Barat",
  landArea: 389,
  buildingArea: 861,
  certificateType: "SHGB",
  description:
  `- 3 menit dari Eka Hospital Permata Hijau
- 8 menit dari BINUS School Simprug
- 9 menit dari Stasiun Kebayoran
- 14 menit dari Senayan City Mall
- 15 menit dari Gerbang Tol Senayan`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1fAAa68W3uDWPfB033JWIPoDFPQaEE3Ye"),
    getDriveImageUrl("https://drive.google.com/open?id=1RkVg2ZbnODX7_idowZD7ZBqqtdfS9izq"),
    getDriveImageUrl("https://drive.google.com/open?id=1zrcZLngx8SpGOgjtQ7RXvaG94ALzhb14"),
    getDriveImageUrl("https://drive.google.com/open?id=1wKWHP9XRErU834gt-BpSI_www3RKi4cd"),
    getDriveImageUrl("https://drive.google.com/open?id=1UumAT4Woj86ROcC6jM9rZ2vPZCDwFP-N")
  ],
  endPrice: 11700000000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0160", // <-- ASET BNI (KEBON JERUK, JAKSEL)
  title: "AGUNAN LELANG RUMAH",
  isHidden: true,
  type: "Rumah",
  location: "Jalan Mampang Prapatan XI Blok C No.1, Kel. Tegal Parang, Kec. Mampang Prapatan, Kota Jakarta Selatan, DKI Jakarta",
  provinsi: "DKI Jakarta",
  kota: "Jakarta Selatan",
  landArea: 160,
  buildingArea: 0,
  certificateType: "SHM",
  description:
  `- 5 menit dari RS Siloam Mampang
- 8 menit dari Stasiun LRT Pancoran bank bjb
- 12 menit dari Gerbang Tol Cawang
- 15 menit dari Universitas Sampoerna
- 16 menit dari Kuningan City Mall`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1r3xxXl8RzIcV9VDLgraPxFDljflRtHKb"),
    getDriveImageUrl("https://drive.google.com/open?id=1ptht8afG_2x96bVMTyjUW4cGE-0pqP4G"),
    getDriveImageUrl("https://drive.google.com/open?id=1lrf6YCyCZocr7VfRnvppMN42h9J82jzj")
  ],
  endPrice: 2125600000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0159", // <-- KRISTIANTONO
  title: "AGUNAN LELANG TANAH",
  isHidden: true,
  type: "Tanah",
  location: "Jalan Ikan Gurami, Kel. Karangrejo, Kec. Banyuwangi, Kab. Banyuwangi, Prov. Jawa Timur",
  provinsi: "Jawa Timur",
  kota: "Banyuwangi",
  landArea: 4824,
  buildingArea: 0,
  certificateType: "SHM",
  description:
  `- 4 menit dari Taman Blambangan
- 5 menit dari SMPN 1 Banyuwangi
- 6 menit dari Roxy Banyuwangi
- 6 menit dari Alun-Alun Kota Banyuwangi
- 7 menit dari RSUD Blambangan`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1JWU02H4l_rAgfH9q4QiirA7cpta5ZztT"),
    getDriveImageUrl("https://drive.google.com/open?id=1dPhEMwZhoW57dyYmWL0ckGz2wGnDh7j7"),
    getDriveImageUrl("https://drive.google.com/open?id=1862UuTC4fTNBRKS6UwDZjdYft8kXKyDM"),
    getDriveImageUrl("https://drive.google.com/open?id=1q8gbg26Fg-7pYXVw89JIA2rIfNeaz6NK"),
    getDriveImageUrl("https://drive.google.com/open?id=1qqJl9haH5NoAccFw5_3jxTXwm5RKZBv-")
  ],
  endPrice: 2670000000,
    tanggalLelang: "2026-11-05",
    batasWaktuLelang: "-",
    jamLelang: "10:20 WIB",
},
{
  id: "RLI_ELP_0158", // <-- MUHAMMAD RUJI
  title: "SEGERA LELANG TANAH",
  isHidden: true,
  type: "Tanah",
  location: "Dusun Blobo, Desa Sukoraharjo, Kec. Kepanjen, Kab. Malang, Prov. Jawa Timur",
  provinsi: "Jawa Timur",
  kota: "Malang",
  landArea: 1509,
  buildingArea: 0,
  certificateType: "SHM",
  description:
  `- 9 menit dari RSUD Kanjuruhan Kota Kepanjen
- 9 menit dari Stasiun Kepanjen
- 9 menit dari Univ. Islam Raden Rahmat
- 10 menit dari SMAN 1 Kepanjen
- 18 menit dari Pasar Bululawang`,
  status: "Lelang Segera",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1kfkCrPmg7sTskuBfKMOofFcUCkKB5nlK"),
    getDriveImageUrl("https://drive.google.com/open?id=1ppMgQuYbPZs-702EE5uHXJPk-FPw1jx8"),
    getDriveImageUrl("https://drive.google.com/open?id=1fWk3X3T8D663KbaTN5zLT6-SRZ8aGOqe"),
    getDriveImageUrl("https://drive.google.com/open?id=1sC9XnoCPzoGJArKQNcqV8zsfDXMuSH8M"),
    getDriveImageUrl("https://drive.google.com/open?id=1riLbiePaiBxWTT1pWe0FmBk5i88i24Oq"),
    getDriveImageUrl("https://drive.google.com/open?id=1OlF-JnhcPie6NJM6qrLlbbfIP1VI9R6W"),
    getDriveImageUrl("https://drive.google.com/open?id=1PCaYZHT1Ide3lPZbh_F9vFdlxani23e3"),
    getDriveImageUrl("https://drive.google.com/open?id=1OlxPLYSz6450aR4ShwrH8MXNRRPokUM6"),
    getDriveImageUrl("https://drive.google.com/open?id=1Ww9_hVImdC-thJcwgw7prRsfkeXNAObj")
  ],
  endPrice: 209800000,
  tanggalLelang: "-",
  batasWaktuLelang: "-",
},
{
  id: "RLI_ELP_0157", // <-- SUWANDI SHM 1953
  title: "AGUNAN LELANG TANAH",
  isHidden: true,
  type: "Tanah",
  location: "Dusun Krajan, Desa Clumprit, Kec. Pagelaran, Kab. Malang, Prov. Jawa Timur",
  provinsi: "Jawa Timur",
  kota: "Malang",
  landArea: 1543,
  buildingArea: 0,
  certificateType: "SHM",
  description:
  `- 9 menit dari RSUD Kanjuruhan Kota Kepanjen
- 9 menit dari Stasiun Kepanjen
- 9 menit dari Univ. Islam Raden Rahmat
- 10 menit dari SMAN 1 Kepanjen
- 18 menit dari Pasar Bululawang`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1-WVtP1v8XYQZAZ62KG9VuodvIv3yRug8"),
    getDriveImageUrl("https://drive.google.com/open?id=1qbe5uj4E0AlSwJeJ0CUOu2cnZ-ILUwwJ"),
    getDriveImageUrl("https://drive.google.com/open?id=1juoBhePkPHs67_SL_9F-igelH-gWYYxa"),
    getDriveImageUrl("https://drive.google.com/open?id=1sDtUzgX66QUW11SB_v2WlQ1JSO8ropEq")
  ],
  endPrice: 401200000,
  tanggalLelang: "2026-10-07",
  batasWaktuLelang: "-",
  jamLelang: "10:15 WIB",
},
{
  id: "RLI_ELP_0156", // <-- SUWANDI SHM 1954
  title: "AGUNAN LELANG TANAH",
  isHidden: true,
  type: "Tanah",
  location: "Dusun Krajan, Desa Clumprit, Kec. Pagelaran, Kab. Malang, Prov. Jawa Timur",
  provinsi: "Jawa Timur",
  kota: "Malang",
  landArea: 713,
  buildingArea: 0,
  certificateType: "SHM",
  description:
  `- 9 menit dari RSUD Kanjuruhan Kota Kepanjen
- 9 menit dari Stasiun Kepanjen
- 9 menit dari Univ. Islam Raden Rahmat
- 10 menit dari SMAN 1 Kepanjen
- 18 menit dari Pasar Bululawang`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1Bw9xkdpYH-6BYPaWeHH6w4YGEAV7qEfW"),
    getDriveImageUrl("https://drive.google.com/open?id=1Wj6Db-m_RofA4XeUP8aJLc3MFTo_aiTT"),
    getDriveImageUrl("https://drive.google.com/open?id=1VmLU8tqxCQQa5BuJjQUb_ZACax8i-eLE"),
    getDriveImageUrl("https://drive.google.com/open?id=19fY1ATFP46xOn8zFdufYVY1cJ-rfV9YP")
  ],
  endPrice: 156900000,
  tanggalLelang: "2026-10-07",
  batasWaktuLelang: "-",
  jamLelang: "10:15 WIB",
},
{
  id: "RLI_ELP_0153", // <-- PT. UDANG MAS MAKMUR (RUMAH)
  title: "AGUNAN LELANG RUMAH",
  isHidden: true,
  type: "Rumah",
  location: "Perumahan Villa City Garden, Blok C No. 1, Kel. Sukaraja, Kec. Telukbelung Selatan, Kota Bandarlampung, Prov. Lampung",
  provinsi: "Lampung",
  kota: "Bandar Lampung",
  landArea: 446,
  buildingArea: 631.44,
  certificateType: "SHM",
  description:
  `- 4 menit dari Pantai Sukaraja Lampung
- 5 menit dari Lampung City Mall
- 7 menit dari SMAN 6 Bandar Lampung
- 7 menit dari Gunung Kunyit
- 7 menit dari Pahoman Stadium`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1EfPXmeNvywlgAr0CcdTPT9v5AiCe9Rar"),
    getDriveImageUrl("https://drive.google.com/open?id=16UNXflV-Ik_c9Wp1pbIRbaIJqAp42KQQ"),
    getDriveImageUrl("https://drive.google.com/open?id=1jUAMiZmcl78Xl2VEnnV-hYMFmEKmqAjv"),
    getDriveImageUrl("https://drive.google.com/open?id=1R_5d1Lt0Sz9Kn3wrnqgZOdtWVDttAgWg")
  ],
  endPrice: 3286000000,
  tanggalLelang: "2026-09-11",
  batasWaktuLelang: "-",
  jamLelang: "10:00 WIB",
},
{
  id: "RLI_ELP_0152", // <-- PT. SAMALINDO JAYA MANDIRI (RUKO JAKARTA)
  title: "AGUNAN LELANG RUKO",
  isHidden: true,
  type: "Ruko",
  location: "Jalan Senen Raya III (Jalan Kenanga), Komplek Ruko Atrium Senen Blok C No. 2, 3 dan 4, Kel. Senen, Kec. Senen, Kota Jakarta Pusat",
  provinsi: "DKI Jakarta",
  kota: "Jakarta Pusat",
  landArea: 231,
  buildingArea: 924,
  certificateType: "SHGB",
  description:
  `- 3 menit dari Mal Atrium Senen
- 6 menit dari Stasiun Pasar Senen
- 6 menit dari RSPAD Gatot Soebroto
- 10 menit dari Monumen Nasional
- 19 menit dari Gerbang Tol Rawamangun`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1DCPVXzLCzPDqIk98aIQKur9wD4Ns9uxI"),
    getDriveImageUrl("https://drive.google.com/open?id=1RjGkiRTdJi7gnxPyKlEq2GzaZRbObJoU"),
    getDriveImageUrl("https://drive.google.com/open?id=1BqBSEO0XG6aqU09B4XS34quC6puK7P3A"),
    getDriveImageUrl("https://drive.google.com/open?id=1YIGSkQjxUkSf89F6xA6LaX4pfRJNW_tz"),
    getDriveImageUrl("https://drive.google.com/open?id=1tcMqykJ_2cV0MIS5nzLkksVkxNY5qZbL"),
    getDriveImageUrl("https://drive.google.com/open?id=1fetmeutwhyof3a5fFtZCy9oxh5fmNzVJ")
  ],
  endPrice: 3691400000,
  tanggalLelang: "2027-01-12",
  batasWaktuLelang: "-",
      jamLelang: "14:20 WIB",
},
{
  id: "RLI_ELP_0151", // <-- PT. SAMALINDO JAYA MANDIRI TANGERANG
  title: "AGUNAN LELANG RUMAH TINGGAL",
  isHidden: true,
  type: "Rumah",
  location: "Jalan Prof Dr. Hamka No. 6, Kel. Gaga, Kec. Larangan, Kota Tangerang, Prov. Banten",
  provinsi: "Banten",
  kota: "Tangerang",
  landArea: 1480,
  buildingArea: 1115,
  certificateType: "SHGB",
  description:
  `- 7 menit dari Pasar Kreo Ciledug
- 8 menit dari SMAN 12 Kota Tangerang
- 9 menit dari RS Hermina Ciledug
- 10 menit dari Universitas Budi Luhur
- 16 menit dari Gerbang Tol Joglo 1`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1ws0ZCnL-3_l3nlf22AbqnYNLsZ5W-Uoa"),
    getDriveImageUrl("https://drive.google.com/open?id=11JU4_YfwFOvZyKyrN8GV0dK_hNLRI8R5"),
    getDriveImageUrl("https://drive.google.com/open?id=1bhmtlFeMSBRQ6_x1SCkH9a7B683ODHgN"),
    getDriveImageUrl("https://drive.google.com/open?id=1vAWAIGevc-czN2ZuqJAWUD5Vh6xOOxl-")
  ],
  endPrice: 5050000000,
  tanggalLelang: "2026-10-28",
  batasWaktuLelang: "-",
      jamLelang: "10:30 WIB",
},
{
  id: "RLI_ELP_0150", // <-- LUTFIA ANDRIANI
  title: "AGUNAN LELANG RUMAH TINGGAL",
  isHidden: true,
  type: "Rumah",
  location: "Perumahan Samani Residence Kav. C3, Jalan Tunjung, Desa Ungasan, Kec. Kuta Selatan, Kab. Badung, Prov. Bali",
  provinsi: "Bali",
  kota: "Badung",
  landArea: 178,
  buildingArea: 158,
  certificateType: "SHM",
  description:
  `- 1 menit dari SDN 7 Ungasan
- 8 menit dari Pasar Telaga Saru Ungasan
- 8 menit dari Puskesmas Ungasan
- 10 menit dari Pantai Melasti Ungasan
- 11 menit dari Garuda Wisnu Kencana Cultural Park`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1XoA77jReVRSMtPZ1NQ1ZHGbEXELFxMhX"),
    getDriveImageUrl("https://drive.google.com/open?id=1OmmHSl_4Qs1Hp_Z3N-mhPIh9WlDRD-3t"),
    getDriveImageUrl("https://drive.google.com/open?id=1hNtaATCDMr4Mfyj5LtvjqQFd7vYA4vsY"),
    getDriveImageUrl("https://drive.google.com/open?id=1mw8AwUUU4CrGC92phpNNCy2YV42venID"),
    getDriveImageUrl("https://drive.google.com/open?id=1aWT1PkCVHoyVnsTHLRdBpv0BMlTYAFIM"),
    getDriveImageUrl("https://drive.google.com/open?id=1V0ssXmFUuBcatSzodEwVcmp31Cf5Yxik"),
    getDriveImageUrl("https://drive.google.com/open?id=1RUgt20yFImDxKgKgzRNVfcozwxbcFt3T"),
    getDriveImageUrl("https://drive.google.com/open?id=1mBzvTWHczWy8vSIuSg5tjYqdBdGJkqPB")
  ],
  endPrice: 1443870000,
  tanggalLelang: "2026-07-14",
  batasWaktuLelang: "-",
  jamLelang: "09:30 WIB",
},
{
  id: "RLI_ELP_0149", // <-- PT. JUMBO JADE
  title: "AGUNAN LELANG RUKO",
  isHidden: true,
  type: "Ruko",
  location: "Jalan Landak/Serigala No. 67, Kelurahan Mamajang Dalam, Kecamatan Mamajang, Kota Makassar, Provinsi Sulawesi Selatan",
  provinsi: "Sulawesi Selatan",
  kota: "Makassar",
  landArea: 483,
  buildingArea: 560,
  certificateType: "SHM",
  description:
  `- 4 menit dari Mal Ratu Indah
- 6 menit dari RSUD Haji Makassar
- 10 menit dari Universitas Negeri Makassar
- 18 menit dari Pantai Akkarena
- 19 menit dari Gerbang Tol Cambaya`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1Vt6zj9gL7LRvwPPIo2illF_wMcn31GYu"),
    getDriveImageUrl("https://drive.google.com/open?id=1nidBjMOQEDG2QMVypQ-bhqBb87LvQmag"),
    getDriveImageUrl("https://drive.google.com/open?id=1_xYVVlB84ixiZmoIlhlfYXmjSUcJLIl_"),
    getDriveImageUrl("https://drive.google.com/open?id=1iNTRWM9fYq6Pey9Ip3j-mXBwbJ2lnqw8"),
    getDriveImageUrl("https://drive.google.com/open?id=1IxevgmcWNikeVtda-vqDD1x0SyceFCEv")
  ],
  endPrice: 5320000000,
    tanggalLelang: "2026-06-24",
    batasWaktuLelang: "-",
    jamLelang: "13:00 WIB",
},
{
  id: "RLI_ELP_0148", // <-- PT. MULTI TRADING PRATAMA SHGB 21399
  title: "AGUNAN LELANG TANAH",
  isHidden: true,
  type: "Tanah",
  location: "Jalan Lingkungan Bukit Villa Mas, Kel. Pandang, Kec. Panakkukang, Kota Makassar, Prov. Sulawesi Selatan",
  provinsi: "Sulawesi Selatan",
  kota: "Makassar",
  landArea: 396,
  buildingArea: 0,
  certificateType: "SHGB",
  description:
  `- 9 menit dari Univ. Muslim Indonesia
- 10 menit dari Mall Panakkukang
- 11 menit dari RS. Hermina Makassar
- 12 menit dari Pakui Sayang Park
- 18 menit dari Gerbang Tol Cambaya`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=10fbvFq-w5FYMgiEfHDiJX3pccA12O_uQ"),
    getDriveImageUrl("https://drive.google.com/open?id=1QIs0WPS7n9HfW9y7WcUt75hMjEzYSlmc"),
    getDriveImageUrl("https://drive.google.com/open?id=1aWF4JAi3OTPxxBNWP4SwpUXIOUIjlkkx"),
    getDriveImageUrl("https://drive.google.com/open?id=1okMSIJBsrGFG9wHOcClRhllHfdMrqVkn"),
    getDriveImageUrl("https://drive.google.com/open?id=1LbddFELXq2G1mRdpwu7Lij336gvBwoJy")
  ],
  endPrice: 38722224000,
    tanggalLelang: "2026-11-10",
    batasWaktuLelang: "-",
    jamLelang: "10:15 WIB",
},
{
  id: "RLI_ELP_0147", // <-- PT. MULTI TRADING PRATAMA SHGB 21384, 21385
  title: "AGUNAN LELANG TANAH",
  isHidden: true,
  type: "Tanah",
  location: "Jalan Lingkungan Bukit Villa Mas, Kel. Pandang, Kec. Panakkukang, Kota Makassar, Prov. Sulawesi Selatan",
  provinsi: "Sulawesi Selatan",
  kota: "Makassar",
  landArea: 1288,
  buildingArea: 0,
  certificateType: "SHGB",
  description:
  `- 9 menit dari Univ. Muslim Indonesia
- 10 menit dari Mall Panakkukang
- 11 menit dari RS. Hermina Makassar
- 12 menit dari Pakui Sayang Park
- 18 menit dari Gerbang Tol Cambaya`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1U4U3Py0hK9iB1Kz4jl-oRek24CuVncpN"),
    getDriveImageUrl("https://drive.google.com/open?id=1LzYrIS_Of-uoMfuVMEm94OIm5ddTuIkR"),
    getDriveImageUrl("https://drive.google.com/open?id=1rIfyeJZOFzStxVrRMFxh-bhWQy6cg0MA"),
    getDriveImageUrl("https://drive.google.com/open?id=1atF2Wvzv-MUlMPByDsMg5WbUdEJGari_")
  ],
  endPrice: 15383872000,
    tanggalLelang: "2026-11-10",
    batasWaktuLelang: "-",
    jamLelang: "10:15 WIB",
},
{
  id: "RLI_ELP_0146", // <-- PT. MULTI TRADING PRATAMA 5 SHGB
  title: "AGUNAN LELANG TANAH",
  isHidden: true,
  type: "Tanah",
  location: "Jalan Lingkungan Bukit Villa Mas, Kel. Pandang, Kec. Panakkukang, Kota Makassar, Prov. Sulawesi Selatan",
  provinsi: "Sulawesi Selatan",
  kota: "Makassar",
  landArea: 3286,
  buildingArea: 0,
  certificateType: "SHGB",
  description:
  `- 9 menit dari Univ. Muslim Indonesia
- 10 menit dari Mall Panakkukang
- 11 menit dari RS. Hermina Makassar
- 12 menit dari Pakui Sayang Park
- 18 menit dari Gerbang Tol Cambaya`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1q0izytAq1GsOHvtNOjK8Qbd73lBK9TxO"),
    getDriveImageUrl("https://drive.google.com/open?id=1Bxj71Q5cwX2JfsJwg6djtEtJF0aVx4F3"),
    getDriveImageUrl("https://drive.google.com/open?id=1IWyMPBwtg3Bj8dLGMllBfvw7D8jR5dZP"),
    getDriveImageUrl("https://drive.google.com/open?id=1K8UEwgLoZ1rU7ZH7KhC8XfwAGMLN_iRE")
  ],
  endPrice: 4888224000,
    tanggalLelang: "2026-11-10",
    batasWaktuLelang: "-",
    jamLelang: "10:15 WIB",
},
{
  id: "RLI_ELP_0145", // <-- AINUN JARIYAH
  title: "AGUNAN LELANG RUMAH TINGGAL",
  isHidden: true,
  type: "Rumah",
  location: "Desa Simoanginangin, Kec. Wonoayu, Kab. Sidoarjo, Prov. Jawa Timur",
  provinsi: "Jawa Timur",
  kota: "Sidoarjo",
  landArea: 193,
  buildingArea: 107,
  certificateType: "SHM",
  description:
  `- 1 menit dari Jalan Raya Simo Angin-Angin
- 5 menit dari Pasar Wonoayu
- 6 menit dari SMAN 1 Wonoayu
- 6 menit dari Kolam Renang Jedong Cangkring
- 7 menit dari RSU Al-Islam H.M Mawardi`,
  status: "Lelang Aktif",
  image: [
    getDriveImageUrl("https://drive.google.com/open?id=1zA1hlwcJdbSsXgEmNAMFU6bNWeR6Vjky"),
    getDriveImageUrl("https://drive.google.com/open?id=1Y3_E7a2i6Aikge2Immfv28eKeLXmM3fV"),
    getDriveImageUrl("https://drive.google.com/open?id=1pQK3NPSnN5xbXkRws_kZWHQCUUVxbKK4"),
    getDriveImageUrl("https://drive.google.com/open?id=1ytF3y1o3oBmgTLm76sy7VHAstF3cjK3C")
  ],
  endPrice: 388000000,
    tanggalLelang: "2026-12-20",
    batasWaktuLelang: "-",
    jamLelang: "10:00 WIB",
},
            {
    id: "RLI_ELP_0141", // <-- PT. SERUNI INDAH
    title: "AGUNAN LELANG PABRIK, KANTOR DAN GUDANG",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Gudang",
    location: "Komplek Ruko Luwuk Shopping Mall No. T-18, Jalan MT Haryono, Kel. Luwuk, Kec. Luwuk, Kab. Banggai, Prov. Sulawesi Tengah",
    provinsi: "Sulawesi Selatan",
    kota: "Banggai",
    landArea: 4136,
    buildingArea: 5079,
    certificateType: "SHM" ,
    description:
    `- 1 menit dari Luwuk Shopping Mall
- 1 menit dari Teluk Luwuk
- 4 menit dari Universitas Muhammadiyah Luwuk
- 5 menit dari RS Claire Medika Luwuk
- 8 menit dari Pelabuhan Luwuk`,
    status: "Lelang Aktif",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1k-O1jjXRJpcuu1vscAuit6rXQWkRm0aT"),
      getDriveImageUrl("https://drive.google.com/open?id=1mWPmwiT4yN10NntfKwWx1eCli-SuHiJB"),
      getDriveImageUrl("https://drive.google.com/open?id=1QsB67FA_sm1t3AhvWScR9E6aiJyHyMdP"),
      getDriveImageUrl("https://drive.google.com/open?id=1mQ5a9WZosTCP0jZ7UUNI8AkHX3EI0igb")
    ],
    endPrice: 10000000000,
    tanggalLelang: "2026-07-28",
    batasWaktuLelang: "-",
    jamLelang: "10:45 WIB",
  },
      {
    id: "RLI_ELP_0136", // <-- PT. MULTI TRADING PRATAMA (BIRINGKANAYA SHM 21016)
    title: "SEGERA LELANG TANAH",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Tanah",
    location: "Jl. Ir. Sutami (masuk kedalam), Kel. Parang Loe (dh. Bira), Kec. Tamalanrea (dh. Biringkanaya), Kota Makassar (dh. Ujung Pandang), Prov. Sulawesi Selatan",
    provinsi: "Sulawesi Selatan",
    kota: "Makassar",
    landArea: 54000,
    buildingArea: 0,
    certificateType: "SHM" ,
    description:
    `- 16 menit dari Pelabuhan Makassar New Port
- 16 menit dari RS Primaya Makassar
- 20 menit dari Gerbang Tol Parangloe
- 21 menit dari Nipah Mall Makassar
- 30 menit dari Bandara Internasional Sultan Hasanuddin`,
    status: "Lelang Segera",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1oyTREpjRbkejnqxy58EBhfsnfx638x-J"),
      getDriveImageUrl("https://drive.google.com/open?id=1nWXtXun8hzGu7YUHb07QY4CYWdo9dGvF"),
      getDriveImageUrl("https://drive.google.com/open?id=14jVqo_C0PPbyD2EhcpbQr0gOuH-GJDfr"),
      getDriveImageUrl("https://drive.google.com/open?id=1rKWjVYrGkniCHxtKCoDY0watlvH3N8Sa")
    ],
    endPrice: 21060000000,
    tanggalLelang: "-",
    batasWaktuLelang: "-",
  },
    {
    id: "RLI_ELP_0135", // <-- PT. GOLDEN STONE INDONESIA
    title: "AGUNAN LELANG TANAH",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Tanah",
    location: "Dukuh Nganginan, RT 005/RW 001, Kel. Besole, Kec. Besuki, Kab. Tulungagung, Prov. Jawa Timur",
    provinsi: "Jawa Timur",
    kota: "Tulungagung",
    landArea: 54050,
    buildingArea: 0,
    certificateType: "SHGB" ,
    description:
    `- 2 menit dari SDN Besole 1
- 3 menit dari Klinik Pratama Zamzam Medika Besole
- 5 menit dari Pasar Desa Besole
- 5 menit dari SPBU Pertamina Ngentrong
- 5 menit dari Telaga Bedalem`,
    status: "Lelang Aktif",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1ji3KlnADHhToL49ubTICPqd2eHSUSKIz"),
      getDriveImageUrl("https://drive.google.com/open?id=1Cp00DwdzbJwWNWMNDg_Veeu2OlN_uvJK"),
      getDriveImageUrl("https://drive.google.com/open?id=1yqb_xejgEB5WAUvhdyEl_O8C406-zKrn"),
      getDriveImageUrl("https://drive.google.com/open?id=1Elm_0zFEutSXstQAto9b6mNqci2Q2uqx"),
      getDriveImageUrl("https://drive.google.com/open?id=19_NIQAGFvKxD801w7EHC2VG45HKAOEJi"),
      getDriveImageUrl("https://drive.google.com/open?id=1TJZsBhR2GlesEMaEa_cFkZGsuD4HwDlR"),
      getDriveImageUrl("https://drive.google.com/open?id=1wexhL5YeoJaNysWS5KlHBn_B2lTxficu"),
      getDriveImageUrl("https://drive.google.com/open?id=1hFeebi2nK5xO_x7srvN7KjjNmlhT5InM"),
      getDriveImageUrl("https://drive.google.com/open?id=1ejJKAzjSyZBL5F3m3M9Xq0D8rLlFqP2i")
    ],
    endPrice: 17777045000,
  tanggalLelang: "2026-11-24",
  batasWaktuLelang: "-",
  jamLelang: "10:30 WIB",
  },
               {
    id: "RLI_ELP_0134", // ZULFITRI NASUTION
    title: "AGUNAN LELANG RUKO",
    isHidden: true,
    type: "Ruko",
    location: "Puri Matahari Persada, RT. 001 RW.010, Desa Laladon, Kec. Ciomas, Kab. Bogor, Prov. Jawa Barat",
    provinsi: "Jawa Barat",
    kota: "Bogor",
    landArea: 72,
    buildingArea: 216,
    certificateType: "SHM",
    description:
    `- 2 menit dari Terminal Laladon
- 8 menit dari SMAN 1 Dramaga
- 9 menit dari Hari Hari Dramaga Bogor
- 9 menit dari RS Graha Medika Bogor
- 17 menit dari Akses Tol Borr Arah Barat`,
    status: "Lelang Aktif",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1_JyWBizVAlrSvr9kMmCs0UNJ5JGGbv1P"),
      getDriveImageUrl("https://drive.google.com/open?id=1S3naibMqrAkIN7UQcYMR1nXj4JUGmyg5"),
      getDriveImageUrl("https://drive.google.com/open?id=1jCmVgDNeP5Ig88jKixJXAlT1xaLuIAxW"),
      getDriveImageUrl("https://drive.google.com/open?id=1btTGzUC9bndJEF07HCrSQEBhfbgDIg0b"),
      getDriveImageUrl("https://drive.google.com/open?id=1JkS8QlaDIvJPmkaEY1YohYw0xfAfqIOR"),
      getDriveImageUrl("https://drive.google.com/open?id=1lN5hhFx6cLRLNmfluJYDmFiHI_GrXI3M")
    ],
    endPrice: 647000000,
    tanggalLelang: "2026-12-15",
    batasWaktuLelang: "-",
    jamLelang: "09:30 WIB",
  },
               {
    id: "RLI_ELP_0133", // LAUW SWIE NGIT
    title: "SEGERA LELANG TANAH",
    isHidden: true,
    type: "Tanah",
    location: "Jalan Udayana No. 88, Kel. Baler Bale Agung, Kec. Negara, Kab. Jembrana, Prov. Bali",
    provinsi: "Bali",
    kota: "Tuban",
    landArea: 7200,
    buildingArea: 0,
    certificateType: "SHM",
    description:
    `- 3 menit dari Rumah Sakit Umum Negara
- 4 menit dari STIKES Jembrana
- 5 menit dari Pasar Negara Bahagia
- 7 menit dari SMAN 1 Negara
- 15 menit dari Pantai Perancak`,
    status: "Lelang Segera",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1xbKhbYhaydcZ0p7H2nIcDMlYjhFy3IhS"),
      getDriveImageUrl("https://drive.google.com/open?id=1g5-EW5fovhz3BoYFGy4RGN_ObnmdVUHI"),
      getDriveImageUrl("https://drive.google.com/open?id=1_vwbBR_yzxu4WVzTBD22xFtQPF8EltBR"),
      getDriveImageUrl("https://drive.google.com/open?id=1d4Jipj2seK9E82RR2ZttQwlog5d4Mw94"),
      getDriveImageUrl("https://drive.google.com/open?id=1mDtb08tv6lwN3KU3JiDmuiyav3z-2dcT"),
      getDriveImageUrl("https://drive.google.com/open?id=1bYL5t3_HbQOS3SHDGvIGeIZozk5R487U"),
      getDriveImageUrl("https://drive.google.com/open?id=11tH9CGq1DE9cN-AqgRV0tT59n-I0-aTP"),
      getDriveImageUrl("https://drive.google.com/open?id=1fo4bptxNN83Dd-xnr0T96s2WNDotqJoq")
    ],
    endPrice: 4027000000,
    tanggalLelang: "-",
    batasWaktuLelang: "-",
  },
             {
    id: "RLI_ELP_0131", // SUMANTRI (SHM 96)
    title: "AGUNAN LELANG RUMAH TINGGAL",
    isHidden: true,
    type: "Rumah",
    location: "Desa Kebonagung, Kec. Rengel, Kab. Tuban",
    provinsi: "Jawa Timur",
    kota: "Tuban",
    landArea: 1255,
    buildingArea: 172,
    certificateType: "SHM",
    description:
    `- 2 menit dari Puskesmas Pembanto Kebonagung
- 2 menit dari SDN Kebonagung Rengel
- 3 menit dari SPBU Pertamina Pekuwon
- 8 menit dari D'fresh Waterpark Rengel
- 10 menit dari Pasar Desa Rengel`,
    status: "Lelang Aktif",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1AQvU8Y3tvx4pNznHUeY4PV8p6nKTLzlL"),
      getDriveImageUrl("https://drive.google.com/open?id=195nKHSxNwTK-ZEdpHefbdHxrzbhUxyzU"),
      getDriveImageUrl("https://drive.google.com/open?id=1ZGsAzwiS86rXcUPL0kwpK1m8nxZq9BSO"),
      getDriveImageUrl("https://drive.google.com/open?id=1Rh3mCnKpZhUx9cjGXZ8ZujFhNS9q1djy"),
      getDriveImageUrl("https://drive.google.com/open?id=12ochvpDk55SJHqM7UJ17EWU9WIbGHNOh"),
      getDriveImageUrl("https://drive.google.com/open?id=140gCywrP_HnLWtP2Z9ADFidm8-HKG49S"),
      getDriveImageUrl("https://drive.google.com/open?id=1xiOtenu3s9WISLkbyg9Ra2bZHrHT8Y-N"),
      getDriveImageUrl("https://drive.google.com/open?id=1afiacM2Kbs0aCLcvaVcOXWJaELK1ta4J")
    ],
    endPrice: 1155000000,
    tanggalLelang: "2026-09-16",
    batasWaktuLelang: "-",
    jamLelang: "10:00 WIB",
  },
           {
    id: "RLI_ELP_0130", // SUMANTRI (SHM 108&187)
    title: "AGUNAN LELANG TOKO DAN RUMAH TINGGAL",
    isHidden: true,
    type: "Rumah",
    location: "Jl. Logawe, Desa Kebonagung, Kec. Rengel, Kab. Tuban",
    provinsi: "Jawa Timur",
    kota: "Tuban",
    landArea: 2658,
    buildingArea: 596,
    certificateType: "SHM",
    description:
    `- 1 menit dari Puskesmas Pembanto Kebonagung
- 1 menit dari SDN Kebonagung Rengel
- 2 menit dari SPBU Pertamina Pekuwon
- 6 menit dari D'fresh Waterpark Rengel
- 8 menit dari Pasar Desa Rengel`,
    status: "Lelang Aktif",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1vLbt7JAYqwKhQKvLDev-OzVQt8AQICZQ"),
      getDriveImageUrl("https://drive.google.com/open?id=14vpbr1jjANxwRFygFImE5z_5svMPNRgg"),
      getDriveImageUrl("https://drive.google.com/open?id=17rBp7eJs8NmgWhUD2_bd2ckWejv91eIb"),
      getDriveImageUrl("https://drive.google.com/open?id=1IkiwwJHBI6YMnC6ob_20_qYmBCzKoNWm"),
      getDriveImageUrl("https://drive.google.com/open?id=13eRndZG1lf19eDKh475MBL7GC7AsCN2S")
    ],
    endPrice: 5448000000,
    tanggalLelang: "2026-09-16",
    batasWaktuLelang: "-",
    jamLelang: "10:00 WIB",
  },
         {
    id: "RLI_ELP_0129", // RULLY ACHMAD SANUSI
    title: "AGUNAN LELANG RUMAH TINGGAL",
    isHidden: true,
    type: "Rumah",
    location: "Puri Kapin No. 03, RT. 09 RW. 04, Kel. Jatibening Baru, Kec. Pondok Gede, Kota Bekasi, Prov. Jawa Barat",
    provinsi: "Jawa Barat",
    kota: "Bekasi",
    landArea: 125,
    buildingArea: 96,
    certificateType: "SHM",
    description:
    `- 1 menit dari LRT Jatibening Baru
- 12 menit dari Mall Cipinang Indah
- 12 menit dari RS Harum Sisma Medika
- 17 menit dari SMAN 81 Jakarta
- 21 menit dari Gerbang Tol Kalimalang 1`,
    status: "Lelang Aktif",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=15cQdQeu_bMNTFO1QEbAUpjxSy7i9Mhg7"),
      getDriveImageUrl("https://drive.google.com/open?id=1K7PMXrHO1-MkpE_dBa7gstPlXVu0Z66c"),
      getDriveImageUrl("https://drive.google.com/open?id=12wiTbUDgchsUegdYHi22l8ZUHG99oBw8"),
      getDriveImageUrl("https://drive.google.com/open?id=1S5TFGoHYocmYRx98aCdKoGeBLoOmFLSk"),
      getDriveImageUrl("https://drive.google.com/open?id=1Nvc8XO4-tFo5nd2T8t9K_QQcVmR7rMmJ")
    ],
    endPrice: 1297211000,
    tanggalLelang: "2026-12-09",
    batasWaktuLelang: "-",
    jamLelang: "09:00 WIB",
  },
       {
    id: "RLI_ELP_0128", // ILHAMUL FITRI
    title: "SEGERA LELANG RUMAH TINGGAL",
    isHidden: true,
    type: "Rumah",
    location: "Perum Dukuh Zamrud, Blok R. 12, No. 1 - 2, RT. 04 RW. 12, Kel. Padurenan, Kec. Mustika Jaya, Kota Bekasi, Prov. Jawa Barat",
    provinsi: "Jawa Barat",
    kota: "Bekasi",
    landArea: 193,
    buildingArea: 85,
    certificateType: "SHM",
    description:
    `- 3 menit dari Pasar Zamrud
- 5 menit dari RS Nusantara
- 8 menit dari SMPN 26 Kota Bekasi
- 8 menit dari FunPark Bekasi Timur Regensi
- 12 menit dari Columbus Waterpark`,
    status: "Lelang Segera",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1DbhUy9dDQ39ea5Bl02lD9JUqZlk2hqzl"),
      getDriveImageUrl("https://drive.google.com/open?id=1npc3hL1ZXX_qg5asZq1MS41bXC1e1uQu"),
      getDriveImageUrl("https://drive.google.com/open?id=1hKH1nssWBlKa4t4hvC8N9s3IcQ_UEcQ8"),
      getDriveImageUrl("https://drive.google.com/open?id=1iix7zYTeMkVDBA76xYQmvAuF3bo1ce7G"),
      getDriveImageUrl("https://drive.google.com/open?id=1t02_nYCjqbS-zStMlyj_H3AMQO6iiwRV"),
      getDriveImageUrl("https://drive.google.com/open?id=1n9gEtEcwvWthlavxT52Fk-wOyTV5O2Na"),
      getDriveImageUrl("https://drive.google.com/open?id=1IBxcCg8OIMxhuT08UT4tFCDXCI-75v1z"),
      getDriveImageUrl("https://drive.google.com/open?id=1xGnSLkS9kcl7BpVp--jXPZ2unlC6Uesc"),
    ],
    endPrice: 1153578000,
    tanggalLelang: "-",
    batasWaktuLelang: "-",
  },
     {
    id: "RLI_ELP_0127", // PT. AFALIS INDONESIA
    title: "AGUNAN LELANG GUDANG PABRIK",
    isHidden: true,
    type: "Gudang",
    location: "Jalan Poros Sidorogo, Desa Trosobo, Kec. Taman, Kab. Sidoarjo, Jawa Timur",
    provinsi: "Jawa Timur",
    kota: "Sidoarjo",
    landArea: 905,
    buildingArea: 918.75,
    certificateType: "SHM",
    description:
    `- 1 menit dari Jalan Raya Krian-Taman
- 7 menit dari Klinik Medika Harmony
- 8 menit dari Super Indo Citra Harmoni
- 16 menit dari SMAN 1 Taman
- 30 menit dari Gerbang Tol Menanggal`,
    status: "Lelang Aktif",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1ob_A2iYB5GTmo-eYshvctRUi8ZfZu1AE"),
      getDriveImageUrl("https://drive.google.com/open?id=1tJxxsD8fIm7LA5vB6ucmvupCaFzwEZ0D"),
      getDriveImageUrl("https://drive.google.com/open?id=15W5S6wkvgW622jYxCqmn0sIdKbHYWrBT"),
      getDriveImageUrl("https://drive.google.com/open?id=1S5GcL51swXWmEIUtPyry5C5jiSS1hlrh"),
      getDriveImageUrl("https://drive.google.com/open?id=1Msp-SMbvgaEuJZAJK5IqPBtSXA9iLv6j")
    ],
    endPrice: 4500000000,
    tanggalLelang: "2026-09-02",
    batasWaktuLelang: "-",
    jamLelang: "14:15 WIB",
  },
   {
    id: "RLI_ELP_0126", // PT. BINTANG TERANG STEEL
    title: "AGUNAN LELANG RUMAH TINGGAL",
    isHidden: true,
    type: "Rumah",
    location: "Jalan Raya Cileungsi-Jonggol, RT.003 RW.003, Desa Cipeucang, Kec. Cileungsi, Kab. Bogor, Jawa Barat",
    provinsi: "Jawa Barat",
    kota: "Bogor",
    landArea: 2486,
    buildingArea: 2486,
    certificateType: "SHM",
    description:
    `- 1 menit dari RSUD RH. Satibi
- 1 menit dari SDN Cipeucang 01
- 9 menit dari Fresh Market Citra Indah City
- 11 menit dari Alun-Alun Kota Jonggol
- 11 menit dari Citra Indah Waterpark`,
    status: "Lelang Aktif",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1pjk15vYUTOq81Hu0GUTmKJuKRqon53b-"),
      getDriveImageUrl("https://drive.google.com/open?id=1E-hCsN4ozcQ0Wu-0kjf6MUTd-6N8XVnC"),
      getDriveImageUrl("https://drive.google.com/open?id=139mjygK2ZyStmhQmN25IW6pG0OVtdV_w"),
      getDriveImageUrl("https://drive.google.com/open?id=1RL0dSYS9btGwYHZ-8MPaP_FTryYIwWKa"),
      getDriveImageUrl("https://drive.google.com/open?id=1yg5NF906hRbWYGTci6Aq6JwC_YbOBkCW"),
      getDriveImageUrl("https://drive.google.com/open?id=1vuCtxPXU7VvH1GR1z26v1L9JL3Sxj-NL")
    ],
    endPrice: 19135000000,
    tanggalLelang: "2026-06-10",
    batasWaktuLelang: "-",
    jamLelang: "09:30 WIB",
  },
      {
    id: "RLI_ELP_0125", // PT. UDANG MAS MAKMUR
    title: "AGUNAN LELANG TANAH",
    isHidden: true,
    type: "Tanah",
    location: "Jalan Raya Punduh Pedada, Desa Sukarame, Kec. Punduh Pedada, Kab. Pesawaran (dh. Kab. Lampung Selatan), Prov. Lampung",
    provinsi: "Lampung",
    kota: "Pesawaran",
    landArea: 138.250,
    buildingArea: 0,
    certificateType: "SHM",
    description:
    `- 1 menit dari Jalan Raya Dirt Road
- 2 menit dari Puskesmas Pedada
- 9 menit dari Pasar Al-Bina
- 12 menit dari Pantai Pancur Permai
- 16 menit dari SMAN 1 Punduh Pedada`,
    status: "Lelang Aktif",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1eln3xnenWrtbl5HTv5OoeOoVyhfnaTBW"),
      getDriveImageUrl("https://drive.google.com/open?id=1yCTFdmqGFUNgDb2Y3tpkeuuA27xJIgpm"),
      getDriveImageUrl("https://drive.google.com/open?id=1L5jRzzz1nkv2lhIqHe9b8AH_P2y4iX6O"),
      getDriveImageUrl("https://drive.google.com/open?id=14II-RhqCVoV8h0h_tmenZxRSUyFJ1dAr"),
      getDriveImageUrl("https://drive.google.com/open?id=19FUdeWZHIpSuc7QCLqPwEKjdp8-DBx2s"),
      getDriveImageUrl("https://drive.google.com/open?id=16-UJicZI74B7DOzL360_NIGBFyy_fT-E"),
      getDriveImageUrl("https://drive.google.com/open?id=1FqwyZPPZN_9GVO9H4f_XMtja3IQH6Mdw")
    ],
    endPrice: 4940000000,
  tanggalLelang: "2026-07-29",
  batasWaktuLelang: "-",
  jamLelang: "10:30 WIB",
  },
    {
    id: "RLI_ELP_0124", // PT. UDANG MAS MAKMUR
    title: "AGUNAN LELANG TANAH",
    isHidden: true,
    type: "Tanah",
    location: "Desa Kekatang, Kec. Marga Punduh (dh. Kec. Punduh Pedada), Kab. Pesawaran (dh. Kab. Lampung Selatan), Prov. Lampung",
    provinsi: "Lampung",
    kota: "Pesawaran",
    landArea: 265.349,
    buildingArea: 0,
    certificateType: "SHM",
    description:
    `- 1 menit dari Jalan Raya Dirt Road
- 2 menit dari Puskesmas Pedada
- 9 menit dari Pasar Al-Bina
- 12 menit dari Pantai Pancur Permai
- 16 menit dari SMAN 1 Punduh Pedada`,
    status: "Lelang Aktif",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1wJwPKWRvj52LLpf5AJrnusbTxqQtkGAK"),
      getDriveImageUrl("https://drive.google.com/open?id=1_XxnLL4Msob0jB0P5yscQFvMvdEMGTdL"),
      getDriveImageUrl("https://drive.google.com/open?id=1my_gbAAeY_1ZWsUIk9uBGcyyrHra1FMU"),
      getDriveImageUrl("https://drive.google.com/open?id=11OdMghSQED5-LlfcjhTK6eKIHUhga73-"),
      getDriveImageUrl("https://drive.google.com/open?id=1NxzwmYtrsN1E7HFZH25pJ_Ybm_ZBhQii"),
      getDriveImageUrl("https://drive.google.com/open?id=1A7vKYVLsmSkiRvR1eSc4sPTvMN6DeT3h"),
      getDriveImageUrl("https://drive.google.com/open?id=1uI00SASEISzuVGYeIQec08nbzpuHSHGG"),
      getDriveImageUrl("https://drive.google.com/open?id=1Z4iaBhJJhtBXWsyREYNldA0dZaxwIakG")
    ],
    endPrice: 8141000000,
  tanggalLelang: "2026-09-11",
  batasWaktuLelang: "-",
  jamLelang: "10:00 WIB",
  },
  {
    id: "RLI_ELP_0123", // Agoes Slamet Wahyudi
    title: "AGUNAN LELANG RUMAH TINGGAL",
    isHidden: true,
    type: "Rumah",
    location: "Perumahan Pesona Mutiara Tidar Blok AL-02, Desa Karangwidoro, Kec. Dau, Kab. Malang, Jawa Timur",
    provinsi: "Jawa Timur",
    kota: "Malang",
    landArea: 84,
    buildingArea: 70,
    certificateType: "SHM",
    description:
    `- 2 menit dari SDN Karangwidoro 2
- 11 menit dari Kolam Renang Lembah Dieng
- 14 menit dari Universitas Brawijaya
- 15 menit dari Mall Dinoyo City
- 15 menit dari RSI UNISMA`,
    status: "Lelang Aktif",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1bn7EKVBJulAkE7r3VLXBo7CJghHejEzu"),
      getDriveImageUrl("https://drive.google.com/open?id=1Sf4xIoLGoadpamDHtnYOXwq7PdR9ZHdT"),
      getDriveImageUrl("https://drive.google.com/open?id=1LPIS70_0Q5wWcIzp7UgyjDCiNWHTeJXC"),
      getDriveImageUrl("https://drive.google.com/open?id=1JkdZ51I4LyNoY1TBzZxM9HcnJkpXgzmQ"),
      getDriveImageUrl("https://drive.google.com/open?id=1ArLoPpUAZ09jHZUyeMbey0GPSSU8Fe_-")
    ],
    endPrice: 420000000,
    tanggalLelang: "2026-05-26",
    batasWaktuLelang: "-",
    jamLelang: "11:00 WIB",
  },
  {
    id: "RLI_ELP_0122", // CRR 05
    title: "SEGERA LELANG TANAH KOSONG",
    isHidden: true,
    type: "Tanah",
    location: "Jl. Indrapura, Kel. Lempongsari, Kec. Gajahmungkur, Kota Semarang, Jawa Tengah",
    provinsi: "Jawa Tengah",
    kota: "Semarang",
    landArea: 5708,
    buildingArea: 0,
    certificateType: "SHM",
    description:
    `- 2 menit dari Mandiri University
- 3 menit dari Rumah Sakit St. Elisabeth
- 6 menit dari SMKN 7 Semarang
- 8 menit dari Mal Ciputra Semarang
- 13 menit dari Gerbang Tol Gayamsari`,
    status: "Lelang Segera",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1AZD5IyGe9H0EFxnQa68JlUUU7LKM9CRd"),
      getDriveImageUrl("https://drive.google.com/open?id=1uCTiPlXzsUR4UPX8_G95dRihZjc59TW_"),
      getDriveImageUrl("https://drive.google.com/open?id=1vF5GmNeSBDpphi2yuPst3za_1IpDF8KD"),
      getDriveImageUrl("https://drive.google.com/open?id=1kYtHlQTYFvHbJFrs0m3C8yf6ZW3ErJ5U"),
      getDriveImageUrl("https://drive.google.com/open?id=1PCVkx0TP6sr6kLjYuM7PaIg46jCnE9C_")
    ],
    endPrice: 41550043290,
    tanggalLelang: "-",
    batasWaktuLelang: "-",
  },
  {
    id: "RLI_ELP_0121", // NAGABHUANA CRR (Kantor)
    title: "SEGERA LELANG RUMAH KANTOR",
    isHidden: true,
    type: "Rumah",
    location: "Komplek Rukan Mitra Sunter Blok B No. 22, Kel. Sunter Jaya, Kec. Tanjung Priok, Kota Jakarta Utara, DKI Jakarta",
    provinsi: "DKI Jakarta",
    kota: "Jakarta Utara",
    landArea: 122,
    buildingArea: 413,
    certificateType: "SHGB",
    description:
    `- 5 menit dari Mall Artha Gading
- 5 menit dari Gerbang Tol Podomoro
- 6 menit dari Rumah Sakit Mitra Keluarga Kelapa Gading
- 7 menit dari Mall Of Indonesia
- 11 menit dari Universitas Jakarta`,
    status: "Lelang Segera",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1Jd_nYZb91Or2IuA0QqFSLMpBLJTMop3L"),
      getDriveImageUrl("https://drive.google.com/open?id=1OTAbE1zb7pBMzwzJ2S7PoCMXFWU_qViY"),
      getDriveImageUrl("https://drive.google.com/open?id=1qfka8pl-gPxEJ6W4xL_6Gx5HpuGewk4e"),
      getDriveImageUrl("https://drive.google.com/open?id=1cxfKitDSfwVH8Db-605ARJ5vIWiBUYHb"),
      getDriveImageUrl("https://drive.google.com/open?id=1evx6I2Rr-aEmSdZH0gbHYZP8Hwcx2PNQ"),
      getDriveImageUrl("https://drive.google.com/open?id=1zmxMAC-UcFEZnkv0hDEANoAYax9wHBH3"),
      getDriveImageUrl("https://drive.google.com/open?id=1vDr2r1Mf0K4WK1wkOfDMdzCDXTLI7O6M")
    ],
    endPrice: 5128634000,
    tanggalLelang: "-",
    batasWaktuLelang: "-",
  },
  {
    id: "RLI_ELP_0120", // NAGABHUANA CRR (RUMAH TINGGAL)
    title: "SEGERA LELANG RUMAH TINGGAL",
    isHidden: true,
    type: "Rumah",
    location: "Perumahan Danau Indah Barat Blok B3 No. 19-20, Kel. Sunter Jaya, Kec. Tanjung Priok, Kota Jakarta Utara, DKI Jakarta",
    provinsi: "DKI Jakarta",
    kota: "Jakarta Utara",
    landArea: 1680,
    buildingArea: 2068,
    certificateType: "SHGB",
    description:
    `- 1 menit dari Gereja Katolik Paroki St. Yohanes Bosco, Taman Sunter
- 1 menit dari Pusat Kuliner Sunter Jaya
- 5 menit dari GOR Sunter & Danau Sunter
- 7 menit dari Mall Of Indonesia
- 10 menit dari Rumah Sakit Mitra Keluarga Kelapa Gading`,
    status: "Lelang Segera",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1V7FiJD_nsP5WTLQBvSVRyhVYLMi5GFJB"),
      getDriveImageUrl("https://drive.google.com/open?id=1aeBHOm85LQgwqiGGxjlUmqniOgAb990J"),
      getDriveImageUrl("https://drive.google.com/open?id=1b_X7zstlLJnTqO7OV_uAL8CNpj_y6oGb"),
      getDriveImageUrl("https://drive.google.com/open?id=13-ZrpfsztJ89GV_jpa-_PQnSu27Yemm2"),
      getDriveImageUrl("https://drive.google.com/open?id=1ujQnToFlTEQOixdKAvozEvXdA03-a-bK"),
      getDriveImageUrl("https://drive.google.com/open?id=1s5v4KbuZo0wyChLyB6AglFSI5fw-O06Y"),
      getDriveImageUrl("https://drive.google.com/open?id=1MLbOShyTm0w3QC3qK88JloyDwf1N-9Jl"),
      getDriveImageUrl("https://drive.google.com/open?id=1fBIGich2wQU_hVbBSO7ianavWcEzUscj"),
      getDriveImageUrl("https://drive.google.com/open?id=1xuLrzcesaFYKbuLkUbCBBDjV-wMKFUnA"),
      getDriveImageUrl("https://drive.google.com/open?id=1ng81maNeq2SIpnwWuaIt-Ya5HF_OHDZ3")
    ],
    endPrice: 27170850000,
    tanggalLelang: "-",
    batasWaktuLelang: "-",
  },
{
    id: "RLI_ELP_0117", // <-- Handoyo
    title: "AGUNAN LELANG BENGKEL",
    isHidden: true, 
    type: "Tanah dan Bangunan",
    location: "Jl. Sawunggaling No. 56, Kel. Ngrowo, Kec. Bojonegoro, Kab. Bojonegoro, Jawa Timur",
    provinsi: "Jawa Timur",
    kota: "Bojonegoro",
    landArea: 386,
    buildingArea: 418,
    certificateType: "SHM",
    description:
    `- 2 menit dari Rumah Sakit Islam Pemuda
- 3 menit dari Bravo Supermarket
- 4 menit dari SMAN 1 Bojonegoro
- 4 menit dari Alun-alun Bojonegoro
- 6 menit dari Universitas Terbuka (Kampus Mangga)`,
    status: "Lelang Aktif",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1seCUk47YNWVB3bwywyxqDBa1gfGjcJex"),
      getDriveImageUrl("https://drive.google.com/open?id=1HkZqZcsJ3ELyIYIzRb11ES4T0NQyZUcF"),
      getDriveImageUrl("https://drive.google.com/open?id=1xmbmvLAP4OY4Yzy1GSOIiCi9OTAaQpYB"),
      getDriveImageUrl("https://drive.google.com/open?id=1eQCbYnMCvm7O2azxZ_OxM2vg_wsOSVMb"),
      getDriveImageUrl("https://drive.google.com/open?id=1TERcGpVxLvkFbwO6lemL41cyw-oSUJCu")
    ],
    endPrice: 1266000000,
    tanggalLelang: "2026-09-10",
    batasWaktuLelang: "-",
    jamLelang: "10:15 WIB",
  },
      {
    id: "RLI_ELP_0115", // <-- Riki Triyo
    title: "AGUNAN LELANG RUMAH TINGGAL",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Rumah",
    location: "Perumahan de Adisucipto Residence Blok E8, Kel. Pandanwangi, Kec. Blimbing, Kota Malang, Jawa Timur",
    provinsi: "Jawa Timur",
    kota: "Malang",
    landArea: 66,
    buildingArea: 45,
    certificateType: "SHM" ,
    description:
    `- 2 menit dari Pasar Pandanwangi
- 2 menit dari SMPN 24 Malang
- 2 menit dari Puskesmas Pandanwangi
- 8 menit dari Terminal Arjosari Malang
- 8 menit dari Kolam Pemancingan Telaga Kencana`,
    status: "Lelang Aktif",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1NHka1OPtw3c6BGNCAypS2glM4kYJLY8J"),
      getDriveImageUrl("https://drive.google.com/open?id=1yrBnOcb1PoQ2Hf7kKMdBkRYeu-qhzF7q"),
      getDriveImageUrl("https://drive.google.com/open?id=1JJfFGVkeHylYGbEWIsmdau-8wJhG1FZh"),
      getDriveImageUrl("https://drive.google.com/open?id=1mx6yknO7ojtGzqBgh2bUCZDkzt5bNNkv"),
      getDriveImageUrl("https://drive.google.com/open?id=1sfKkmMnQ3aO48fvVoiBhHTHiTjsMCzG2")
    ],
    endPrice: 402000000,
    tanggalLelang: "2026-06-04",
    batasWaktuLelang: "-",
    jamLelang: "10:00 WIB",
  },
    {
    id: "RLI_ELP_0114", // <-- Muhammad Saihin
    title: "SEGERA LELANG RUMAH TINGGAL",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Rumah",
    location: "Perumahan Posindo Blok E No. 4, Kel. Turen, Kec. Turen, Kab. Malang, Jawa Timur",
    provinsi: "Jawa Timur",
    kota: "Malang",
    landArea: 72,
    buildingArea: 157,
    certificateType: "SHGB" ,
    description:
    `- 1 menit dari RSU. Bokor Turen
- 1 menit dari SD Negeri Turen 1
- 3 menit dari Jalan Raya Gatot Subroto
- 8 menit dari Pasar Waringin Baru
- 8 menit dari Kamisama Waterpark`,
    status: "Lelang Segera",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=15Re02NDMntV44kbHVVl0OBtZVnWLJmMU"),
      getDriveImageUrl("https://drive.google.com/open?id=1y3-1RejeWT2ANzRYIvdJ-XG6D2pVqHtt"),
      getDriveImageUrl("https://drive.google.com/open?id=16pJ1w_Y77GSFz7sRAkrVItB62sjkE02W"),
      getDriveImageUrl("https://drive.google.com/open?id=1ejY21VfHWvr1lD9YWha3j9EAFOaJAZbl"),
      getDriveImageUrl("https://drive.google.com/open?id=1sUULmeFjHEDzGTpJDkN-Nh73HnZ--fKw"),
      getDriveImageUrl("https://drive.google.com/open?id=11RDhtGy5VF3gzYBDO7WL81NvkQ0Fbb9L"),
      getDriveImageUrl("https://drive.google.com/open?id=17FZ29I2e10fph4plyEB9IdoDNf7plIFi"),
      getDriveImageUrl("https://drive.google.com/open?id=1LohK74RdcxWn9YutBcPXPKeKNTqI1k6p")
    ],
    endPrice: 664000000,
    tanggalLelang: "-",
    batasWaktuLelang: "-",
  },
  {
    id: "RLI_ELP_0113", // <-- Endang Sukmawati
    title: "AGUNAN LELANG RUMAH TINGGAL",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Rumah",
    location: "Jalan Ahmad Yani, Dusun Krajan, RT. 003 RW. 001, Desa Bandungrejo, Kec. Bantur, Kab. Malang, Jawa Timur",
    provinsi: "Jawa Timur",
    kota: "Malang",
    landArea: 609,
    buildingArea: 72,
    certificateType: "SHM" ,
    description:
    `- 1 menit dari Pasar Sumber Kawuk 
- 2 menit dari SD Negeri 1 Bandungrejo Bantur
- 5 menit dari Puskesmas Sumbermanjing Kulon
- 6 menit dari SMPN 1 Pagak
- 10 menit dari Kolam Renang Anugerah`,
    status: "Lelang Aktif",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1pZn4yRgSHXFHsaU6cJRu3pdyk9CQdia1"),
      getDriveImageUrl("https://drive.google.com/open?id=1IZbqY92wgJbbvSKHtnyF5FtYnGrgWFcs"),
      getDriveImageUrl("https://drive.google.com/open?id=1NRmWVQ6JF5QMRIiUpk9pZPRw4Kh68R5g"),
      getDriveImageUrl("https://drive.google.com/open?id=1MSDyUR7RZwIsDyDjjHGreduL2mrynUz-"),
      getDriveImageUrl("https://drive.google.com/open?id=11VI2_XCm50j-_NuHyd1m-sKCUJFfPgcw"),
      getDriveImageUrl("https://drive.google.com/open?id=1-WHX6Fz4CQTG5ASIH7m_pmRtL4Ym6vzW"),
      getDriveImageUrl("https://drive.google.com/open?id=1w92GsGsgpew-XgzYw6y2BRccFn6jrzkZ")
    ],
    endPrice: 450000000,
    tanggalLelang: "2026-06-03",
    batasWaktuLelang: "-",
    jamLelang: "11:30 WIB",
  },
{
    id: "RLI_ELP_0112", // <-- Husniati
    title: "SEGERA LELANG TOKO",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Toko",
    location: "Jl. Raya Dieng, Kel. Pisangcandi, Kec. Sukun, Kota Malang, Jawa Timur",
    provinsi: "Jawa Timur",
    kota: "Malang",
    landArea: 147,
    buildingArea: 190,
    certificateType: "SHM" ,
    description:
    `- 6 menit dari SMKN 3 Malang
- 7 menit dari Mall Olympic Garden (MOG)
- 8 menit dari Alun-Alun Malang
- 9 menit dari Universitas Negeri Malang
- 9 menit dari RSUD Dr. Saiful Anwar`,
    status: "Lelang Segera",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=18goNdqQ6d9msprCYoTlgRab5PpdaNJn-"),
      getDriveImageUrl("https://drive.google.com/open?id=1x73uDkPOWNjU7bSTR4r97mtNryNmglfS"),
      getDriveImageUrl("https://drive.google.com/open?id=1qPYHe2ZRLkHXg5dj5RLZmhMePfWji2dH"),
      getDriveImageUrl("https://drive.google.com/open?id=1MKieRGHHL_nzNUj6VdudgeDLdfnL6TwV"),
      getDriveImageUrl("https://drive.google.com/open?id=1UhdRRMlrhRh-nP4eivMQ9wbxAvzkpnz6")
    ],
    endPrice: 2207000000,
    tanggalLelang: "-",
    batasWaktuLelang: "-",
  },
                        {
    id: "RLI_ELP_0111", // <-- Kisworo
    title: "SEGERA LELANG RUKO",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Ruko",
    location: "Jalan Simpang Gajayana No. 611 Kav. 1, Kel. Dinoyo, Kec. Lowokwaru, Kota Malang, Jawa Timur",
    provinsi: "Jawa Timur",
    kota: "Malang",
    landArea: 60,
    buildingArea: 168,
    certificateType: "SHM" ,
    description:
    `- 3 menit dari Mall Dinoyo City
- 3 menit dari RSI UNISMA
- 6 menit dari Universitas Brawijaya
- 6 menit dari Taman Bunga Merjosari
- 6 menit dari Halte Veteran Kota Malang`,
    status: "Lelang Segera",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1-c89dD5zoEBp55GRzj8yMRqcSjf0UKNa"),
      getDriveImageUrl("https://drive.google.com/open?id=1ZbdRUIbumzeA2V3DR-069IAt0HYwkDa0"),
      getDriveImageUrl("https://drive.google.com/open?id=130srs_Ao4lqI5K29ad9-JX3e4S8CkdOo"),
      getDriveImageUrl("https://drive.google.com/open?id=1rprkcUrGt7WRJHvbJHT9KOx9xQEnwh-3")
    ],
    endPrice: 1764000000,
    tanggalLelang: "-",
    batasWaktuLelang: "-",
  },
                      {
    id: "RLI_ELP_0110", // <-- Nahdiya Sabrina
    title: "AGUNAN LELANG RUKO",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Rumah",
    location: "Ruko Ketawang, Jalan Panglima Sudirman No. 15, Desa Ngadilangkung, Kec. Kepanjen, Kab. Malang, Jawa Timur",
    provinsi: "Jawa Timur",
    kota: "Malang",
    landArea: 77,
    buildingArea: 127,
    certificateType: "SHM" ,
    description:
    `- 2 menit dari Rumah Sakit Wava Husada
- 3 menit dari SMAN 1 Kepanjen
- 4 menit dari Wisata Lembah Dilem Kepanjen
- 6 menit dari Pasar Besar Kepanjen
- 6 menit dari Stasiun Kepanjen`,
    status: "Lelang Aktif",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1qJV8RAqfvCZ7u-DU3sgkrt2itwiR9KLb"),
      getDriveImageUrl("https://drive.google.com/open?id=1lSCP830t05FilR8t1vyMaqqPURLhmZJl"),
      getDriveImageUrl("https://drive.google.com/open?id=1sI6N5ekg6ArBYIDIy7I73docYWkg5w_m"),
      getDriveImageUrl("https://drive.google.com/open?id=1T6ZuDlmjH1TaYr2G-0QOG5triFQuKAyv")
    ],
    endPrice: 650000000,
  tanggalLelang: "2026-08-19",
  batasWaktuLelang: "-",
  jamLelang: "10:00 WIB",
  },
                  {
    id: "RLI_ELP_0108", // <-- Mahmudi
    title: "AGUNAN LELANG RUMAH TINGGAL",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Rumah",
    location: "Jalan Desa Bocek, Kec. Karangploso, Kab. Malang, Jawa Timur",
    provinsi: "Jawa Timur",
    kota: "Malang",
    landArea: 77,
    buildingArea: 74,
    certificateType: "SHM" ,
    description:
    `- 7 menit dari Puskesmas Karangploso
- 7 menit dari SMP Negeri 1 Karangploso
- 7 menit dari Pasar Modern Karangploso
- 10 menit dari POLTEKAD (Politeknik Angkatan Darat)
- 13 menit dari Malang Skyland`,
    status: "Lelang Aktif",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=15yTlLy1Prj3kmMGx1OrGk4zGzv7UqZ5k"),
      getDriveImageUrl("https://drive.google.com/open?id=1ZzFyGb40TZqYl4j2aHGV-Hn_w5kS3sTX"),
      getDriveImageUrl("https://drive.google.com/open?id=1uLUoC2B68WiXYQHgClMzGJHBAsxPgoEz"),
      getDriveImageUrl("https://drive.google.com/open?id=1x419Cm4nXH5XA6bkPR2Kaghe_onflKSz")
    ],
    endPrice: 149000000,
    tanggalLelang: "2026-05-05",
    batasWaktuLelang: "-",
    jamLelang: "10:30 WIB",
  },

                    {
    id: "RLI_ELP_0107", // <-- ADHISTIA VENTIANA DEVI
    title: "AGUNAN LELANG TANAH DAN BANGUNAN",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Tanah dan Bangunan",
    location: "Jalan Gunungsari Brau RT. 001 RW. 010, Desa Gunungsari, Kec. Bumiaji Kota Batu, Provinsi Jawa Timur",
    provinsi: "Jawa Timur",
    kota: "Batu",
    landArea: 184,
    buildingArea: 63,
    certificateType: "SHM" ,
    description:
    `- 1 menit dari SDN Gunungsari 04 Kota Batu 
- 10 menit dari Wisata Paralayang
- 12 menit dari Puskesmas Pujon
- 17 menit dari Alun-Alun Batu
- 19 menit dari Batu Paradise Factory Outlet`,
    status: "Lelang Aktif",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1T9lSeXwjAF1bOj4L7Jbo6tzI6xiQLwnM"),
      getDriveImageUrl("https://drive.google.com/open?id=1DXQIEbgqc7JcVE6LjYVkWHDhmTVVDMhS"),
      getDriveImageUrl("https://drive.google.com/open?id=1td48u04ApVxJv7ue5TFGKxyQ9HmewGrd"),
      getDriveImageUrl("https://drive.google.com/open?id=1pHT3W9tniIqNEimk-d3KmWbeQnLfWNQD"),
      getDriveImageUrl("https://drive.google.com/open?id=1sNnqHliA2eP6CpBw0J9K-xGdLiy3-9_B"),
      getDriveImageUrl("https://drive.google.com/open?id=1V9IiyEy0o6xIsWZjGh06w1E2JhYY4mqM")
    ],
    endPrice: 191000000,
    tanggalLelang: "2026-04-24",
    batasWaktuLelang: "-",
    jamLelang: "10:00 WIB",
  },
                {
    id: "RLI_ELP_0105", // <-- GUNAWAN WIBISONO (Tanah)
    title: "AGUNAN LELANG TANAH",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Tanah",
    location: "Jalan Mahesa, Desa Pujonlor, Kecamatan Pujon, Kabupaten Malang, Provinsi Jawa Timur",
    provinsi: "Jawa Timur",
    kota: "Malang",
    landArea: 1.753,
    buildingArea: 0,
    certificateType: "SHM" ,
    description:
    `- 2 menit dari Pasar Pujon
- 2 menit dari Puskesmas Pujon
- 4 menit dari SMK Negeri 1 Pujon
- 8 menit dari Wisata Goa Pinus
- 12 menit dari Wisata Paralayang`,
    status: "Lelang Aktif",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1qPFADaMeqpsXLvwA0ZaHslIkFtRe91a2"),
      getDriveImageUrl("https://drive.google.com/open?id=1r8b3ra_CyOOg6PG-fl_0bmE0uasc1R_U"),
      getDriveImageUrl("https://drive.google.com/open?id=1bT7Tn-0u0EXW77qtFz0XIVkclElgadz7")
    ],
    endPrice: 1665400000,
  tanggalLelang: "2026-10-13",
  batasWaktuLelang: "-",
  jamLelang: "13:30 WIB",
  },
              {
    id: "RLI_ELP_0104", // <-- GUNAWAN WIBISONO (Rumah)
    title: "AGUNAN LELANG RUMAH TINGGAL",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Rumah",
    location: "Jalan Argomoyo No. 10 RT. 002 RW.006, Kelurahan Lawang, Kecamatan Lawang, Kabupaten Malang, Provinsi Jawa Timur",
    provinsi: "Jawa Timur",
    kota: "Pasuruan",
    landArea: 530,
    buildingArea: 695,
    certificateType: "SHM" ,
    description:
    `- 2 menit dari Stasiun Lawang
- 3 menit dari RSUD Lawang
- 5 menit dari Pasar Lawang
- 6 menit dari SMP Negeri 1 Lawang
- 9 menit dari Pintu Tol Lawang`,
    status: "Lelang Aktif",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1VQyK0OBdcdAaEJv5-f4Cp5XOlMKZ3yn9"),
      getDriveImageUrl("https://drive.google.com/open?id=1irrPPVqy1Gdlikkjvg65dK9Z4_kWWCZb"),
      getDriveImageUrl("https://drive.google.com/open?id=1bPMDYVOckZ0_JqiLHhjInUlAMK_-MZtJ"),
      getDriveImageUrl("https://drive.google.com/open?id=1edmZLLz8itXuQwgeRMBgqr7MzYl-gtz2")
  
    ],
    endPrice: 4024700000,
  tanggalLelang: "2026-10-13",
  batasWaktuLelang: "-",
  jamLelang: "13:30 WIB",
  },
              {
    id: "RLI_ELP_0103", // <-- IRWAN PRASETYO
    title: "AGUNAN LELANG RUMAH TINGGAL",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Rumah",
    location: "Perumahan Puri Bunga Estate, Blok D, No. 7, Kel. Jatimulyo, Kec. Lowokwaru, Kota Malang",
    provinsi: "Jawa Timur",
    kota: "Malang",
    landArea: 118,
    buildingArea: 180,
    certificateType: "SHM" ,
    description:
    `- 5 menit dari RSI UNISMA
- 6 menit dari Universitas Islam Malang
- 6 menit dari Mall Dinoyo City
- 6 menit dari Stadium Sepak Bola UMM
- 8 menit dari Tlogomas Park`,
    status: "Lelang Aktif",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1QJIVUYXTOBctO-3dGSN5MkfrWEShCpQK"),
      getDriveImageUrl("https://drive.google.com/open?id=1Pijt3rokKzlycP6cK512GszqqLzvTbX4"),
      getDriveImageUrl("https://drive.google.com/open?id=16bBB0W_w-PdHhCk09gZpQlvthQVR2cks"),
      getDriveImageUrl("https://drive.google.com/open?id=1Qq-25jtBW-XoEXFyC3NNsBwn2aSus5ly"),
      getDriveImageUrl("https://drive.google.com/open?id=1y3IazyjmmiTNZvaOr1NAlkJcEz7hUv0a")
    ],
    endPrice: 850000000,
    tanggalLelang: "2026-07-23",
    batasWaktuLelang: "-",
    jamLelang: "10:50 WIB",
  },
              {
    id: "RLI_ELP_0102", // <-- PT. EMSINDO POLA CITRA
    title: "AGUNAN LELANG RUMAH TINGGAL",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Rumah",
    location: "Perumahan Liga Mas, Jalan Pancoran Indah VII Blok B2 No. 5, Kel. Pancoran, Kec. Pancoran, Kota Jakarta Selatan, Provinsi DKI Jakarta",
    provinsi: "DKI Jakarta",
    kota: "Jakarta Selatan",
    landArea: 350,
    buildingArea: 245.14,
    certificateType: "SHM" ,
    description:
    `- 5 menit dari Universitas Trilogi
- 7 menit dari Plaza Kalibata
- 8 menit dari Gerbang Tol Cawang
- 10 menit dari Rumah Sakit Tria Dipa
- 10 menit dari Stasiun Pasar Minggu Baru`,
    status: "Lelang Aktif",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1cj3Ir7ewmLRnDoMrOjvQrLhcMR51F-BY"),
      getDriveImageUrl("https://drive.google.com/open?id=1Mk-IE8OJF7YS8tqNunia-LGye92wf2XJ"),
      getDriveImageUrl("https://drive.google.com/open?id=1oJhqeLeKM55HheNBq-Gn4mMCmradismF"),
      getDriveImageUrl("https://drive.google.com/open?id=14_d65t54OCH7tXVq1AHviY918GExvkQZ"),
      getDriveImageUrl("https://drive.google.com/open?id=1DIDvPSGySTeG10sXTbSFSypcfB4AFbxW"),
      getDriveImageUrl("https://drive.google.com/open?id=1eIS4UUkmfYDJTi7oHlfF3CU0P0enGiCV")
    ],
    endPrice: 6700000000,
    tanggalLelang: "2026-06-18",
    batasWaktuLelang: "-",
    jamLelang: "13:50 WIB",
  },
            {
    id: "RLI_ELP_0101", // <-- CV. PUTRO UTOMO (Tanah Pakisaji Malang)
    title: "SEGERA LELANG TANAH SAWAH",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Tanah",
    location: "Desa Glanggang, Kec. Pakisaji, Kab. Malang",
    provinsi: "Jawa Timur",
    kota: "Malang",
    landArea: 3000,
    buildingArea: 0,
    certificateType: "SHM" ,
    description:
    `- 1 menit dari SMPN 2 Pakisaji
- 5 menit dari Pasar Pakisaji
- 6 menit dari RS Hermina Kepanjen
- 12 menit dari Wisata Lembah Dilem Kepanjen
- 14 menit dari Stasiun Kepanjen`,
    status: "Lelang Segera",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1TzrVSflk2kGsPWHtgFbnYvN0AJtatA9-"),
      getDriveImageUrl("https://drive.google.com/open?id=1Ea92huNb3AC9F7kv17uKG_08tGif4ImH"),
      getDriveImageUrl("https://drive.google.com/open?id=1-rE0UP-OxCRMXoEe1Vsz-IMbJAkzAFvn"),
      getDriveImageUrl("https://drive.google.com/open?id=1v4t1WtkQG4rvlm-89zgdRq2qpt_y9PYL"),
      getDriveImageUrl("https://drive.google.com/open?id=15-8cNoC_XTA7UEKqgsW55aMXzO4ntVK6"),
      getDriveImageUrl("https://drive.google.com/open?id=1gCCmAMeFLllUkOEW59NM8Hl8k2sFCJjH"),
      getDriveImageUrl("https://drive.google.com/open?id=1xs7R7uEdMMd2ruE-GNHdqiL_xLDSmVVo")
    ],
    endPrice: 1380000000,
    tanggalLelang: "-",
    batasWaktuLelang: "-",
  },
            {
    id: "RLI_ELP_0100", // <-- CV. PUTRO UTOMO (Tanah Gedangan Malang)
    title: "SEGERA LELANG TANAH",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Tanah",
    location: "Desa Gedangan, Kec. Gedangan, Kab.Malang",
    provinsi: "Jawa Timur",
    kota: "Malang",
    landArea: 7505,
    buildingArea: 0,
    certificateType: "SHM" ,
    description:
    `- 2 menit dari Pasar Gedangan
- 3 menit dari Masjid Besar' Darussalam
- 4 menit dari SD Negeri 3 Girimulyo
- 6 menit dari Puskesmas Gedangan Malang
- 6 menit dari Coban Nirwana`,
    status: "Lelang Segera",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1d5NklbOgizmOgtI0k33_bkyM6XSE2ekO"),
      getDriveImageUrl("https://drive.google.com/open?id=1nOkq8xFTk45IwIyDSeVvmo70tmhy5hmn"),
      getDriveImageUrl("https://drive.google.com/open?id=1RElsi349TZaO6bB92JzHrgCAIpe42ycx"),
      getDriveImageUrl("https://drive.google.com/open?id=1UhUJISpkVzM_xow75bKhxKhvbv9mcuno"),
      getDriveImageUrl("https://drive.google.com/open?id=1-Q1pGNIHxx6cPfDAg2rCicm1RE9SlKSM")
    ],
    endPrice: 1050700000,
    tanggalLelang: "-",
    batasWaktuLelang: "-",
  },
          {
    id: "RLI_ELP_0099", // <-- CV. PUTRO UTOMO (Tanah Lumajang)
    title: "AGUNAN LELANG TANAH",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Rumah",
    location: "Desa Tempeh Lor, Kec. Tempeh, Kab. Lumajang, Jawa Timur",
    provinsi: "Jawa Timur",
    kota: "Lumajang",
    landArea: 552,
    buildingArea: 0,
    certificateType: "SHM" ,
    description:
    `- 2 menit dari Klinik Usada Karya Medical
- 3 menit dari Masjid At-Taqwa
- 4 menit dari SMK Negeri 1 Tempeh
- 9 menit dari Graha Mulia Plaza Lumajang
- 15 menit dari Wisata Gunung Tambuh Raya`,
    status: "Lelang Aktif",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1jriiiL14DpmVlPaJx92cpR070u1VqXQZ"),
      getDriveImageUrl("https://drive.google.com/open?id=1wd1kcHy1ser2WLg8Cn-bjvFppbaB0Nbl"),
      getDriveImageUrl("https://drive.google.com/open?id=1TEsBsmwAryI-6n6H5_Jf1OpcE7-tpm9c"),
      getDriveImageUrl("https://drive.google.com/open?id=1SuQlZnC1I0fLcKOCmpMJLLJindZQmteP"),
      getDriveImageUrl("https://drive.google.com/open?id=1bqshLaCjjOje8PaflZo1y-KBehKLbJQH"),
      getDriveImageUrl("https://drive.google.com/open?id=1pRcxUrgdh3SDTlUpKLwF9nxgtYSmH5iG")
    ],
    endPrice: 398000000,
    tanggalLelang: "2026-09-30",
    batasWaktuLelang: "-",
    jamLelang: "10:00 WIB",
  },
          {
    id: "RLI_ELP_0098", // <-- CV. PUTRO UTOMO (Gudang)
    title: "SEGERA LELANG GUDANG",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Gudang",
    location: "Jl. Hamid Rusdi RT.01 RW. 011, Desa Talok, Kecamatan Turen, Kabupaten Malang",
    provinsi: "Jawa Timur",
    kota: "Malang",
    landArea: 9062,
    buildingArea: 5578,
    certificateType: "SHM" ,
    description:
    `- 3 menit dari Pasar Sedayu Baru
- 3 menit dari Kamisama Waterpark
- 5 menit dari Rumah Sakit Umum Pindad Turen
- 6 menit dari SMKN 1 Turen
- 15 menit dari Universitas Al-Qolam Malang`,
    status: "Lelang Segera",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=13qpTy5YvI-tqK69DYwHEJKrXxF5ZhueO"),
      getDriveImageUrl("https://drive.google.com/open?id=1ZaJvFBfSCXh_RVQh1_XuP9kJKhIuzsU5"),
      getDriveImageUrl("https://drive.google.com/open?id=1ZmaqMGlBO2y-KZiAwKtCIPpxdD4QmEN7"),
      getDriveImageUrl("https://drive.google.com/open?id=1i1v2TLuZdXLNdGTslSBz-Z0o_yHCYqyN")
    ],
    endPrice: 17743865000,
    tanggalLelang: "-",
    batasWaktuLelang: "-",
  },
          {
    id: "RLI_ELP_0097", // <-- PT. RUMAH SAKIT GRIYA MAHARDHIKA YOGYAKARTA (Rumah)
    title: "AGUNAN LELANG RUMAH TINGGAL",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Rumah",
    location: "Perumahan Taman Griya Indah I No. B 102 Desa Ngestiharjo, Kec. Kasihan, Kab. Bantul, DI Yogyakarta",
    provinsi: "DI Yogyakarta",
    kota: "Bantul",
    landArea: 239,
    buildingArea: 184,
    certificateType: "SHGB" ,
    description:
    `- 5 menit dari SMA Negeri 2 Yogyakarta
- 12 menit dari RSU Sakina Idaman
- 13 menit dari Galeria Mall Yogyakarta
- 13 menit dari Jl. Malioboro
- 14 menit dari Universitas Gadjah Mada`,
    status: "Lelang Aktif",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1C7mO1OiwYtnIUl09OJeQazvTvPTO3HpE"),
      getDriveImageUrl("https://drive.google.com/open?id=1XaZGRvJJFD9MYqQH0se9Ye41GlGGAbC9"),
      getDriveImageUrl("https://drive.google.com/open?id=1JsKde545OoEndjyx8TpdZCxEjl8n10jD"),
      getDriveImageUrl("https://drive.google.com/open?id=1kWMqliIwLCQGRA5voLGQlHojqIRxZFdo"),
      getDriveImageUrl("https://drive.google.com/open?id=1eOzahJupIBQOR1Vi4KroWxHYDNOXNEaf"),
      getDriveImageUrl("https://drive.google.com/open?id=1SPf9NN1Q-WG3Nzm2Fwqud_hw27R9mnNP"),
      getDriveImageUrl("https://drive.google.com/open?id=1XWQFDoow99Y9HGZr2nXZvgop4O-ydGLM"),
      getDriveImageUrl("https://drive.google.com/open?id=1LfiQQplsEl4PbsDNNFSMHIw4-R8InpWg"),
      getDriveImageUrl("https://drive.google.com/open?id=1nxCQ8qG4hCWljX3e1yoK7nc2xA0qu5NZ"),
      getDriveImageUrl("https://drive.google.com/open?id=1RSyF0VJsFuUy__Im04oN5EEOTXb3KpiV")
    ],
    endPrice: 1600000000,
    tanggalLelang: "2026-06-03",
    batasWaktuLelang: "-",
    jamLelang: "14:00 WIB",
  },
          {
    id: "RLI_ELP_0096", // <-- PT. RUMAH SAKIT GRIYA MAHARDHIKA YOGYAKARTA (RS)
    title: "AGUNAN LELANG RUMAH SAKIT",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Tanah dan Bangunan",
    location: "Jl. Raya Parangtritis Km. 4,5 Gang Wijayakusuma No. 212 Desa Bangunharjo, Kec. Sewon, Kab. Bantul, DI Yogyakarta",
    provinsi: "DI Yogyakarta",
    kota: "Bantul",
    landArea: 4304,
    buildingArea: 4877,
    certificateType: "SHM" ,
    description:
    `- 2 menit dari SMA Negeri 1 Sewon
- 4 menit dari Institut Seni Indonesia Yogyakarta
- 12 menit dari Terminal Giwangan
- 14 menit dari Taman Sari
- 15 menit dari Jl. Malioboro`,
    status: "Lelang Aktif",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1fB9CHPvVN6gDvXRlRoplKEVZhwISU8tz"),
      getDriveImageUrl("https://drive.google.com/open?id=1QMwvOzV-kyyqLWFHih0MC9O1YDUuWp1V"),
      getDriveImageUrl("https://drive.google.com/open?id=1fAlvoBzQXTPPIeLKTR5sbeb4-Yt7yJpr"),
      getDriveImageUrl("https://drive.google.com/open?id=1FQfJz4eIGK1DQLa3ucTB---b2OILZSwU"),
      getDriveImageUrl("https://drive.google.com/open?id=1iiiaydT3mcjG66vum5ImbbfudhwGAlHQ"),
      getDriveImageUrl("https://drive.google.com/open?id=1r89AbgtOrEM2R3NVKFDAisDUmacX7Acq"),
      getDriveImageUrl("https://drive.google.com/open?id=1S3hiB4IeV2R0I5RCaJ6JGXtwrDWno9Bj"),
      getDriveImageUrl("https://drive.google.com/open?id=1jKLRt5IcE_UAGgoLFc274D5qnK49YKJQ"),
      getDriveImageUrl("https://drive.google.com/open?id=1E4AywhedUEvYpvxr8PkpS-llI5QfZIH7"),
      getDriveImageUrl("https://drive.google.com/open?id=1RV3kkPeRuSwOX8bD6a180RQEpWsWpzbt")
    ],
    endPrice: 16000000000,
    tanggalLelang: "2026-11-24",
    batasWaktuLelang: "-",
    jamLelang: "15:00 WIB",
  },
        {
    id: "RLI_ELP_0095", // <-- PT. GIRILANGGENG ARTA
    title: "AGUNAN LELANG HOTEL",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Hotel",
    location: "Jalan Dr. Setiabudi No. 323-325, Kelurahan Isola, Kecamatan Sukasari, Kota Bandung, Provinsi Jawa Barat",
    provinsi: "Jawa Barat",
    kota: "Bandung",
    landArea: 7986,
    buildingArea: 7844.42,
    certificateType: "SHM" ,
    description:
    `- 4 menit dari Universitas Pendidikan Indonesia
- 12 menit dari Rumah Sakit AU dr. M. Salamun
- 13 menit dari Paris Van Java
- 14 menit dari Alun Alun Lembang
- 16 menit dari Lembang Park & Zoo`,
    status: "Lelang Aktif",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1ZVWdYKscJ7LJkLiGFc3Eb53nqlp7m-rU"),
      getDriveImageUrl("https://drive.google.com/open?id=1_SByGEj8RjxuvTv9YEkk4iUyK217Evyg"),
      getDriveImageUrl("https://drive.google.com/open?id=1vIOavJb4lLorK4JzN4H9hy0XcBeBQ9y0"),
      getDriveImageUrl("https://drive.google.com/open?id=1Vjws0On_6uDHkOK8zwZ_YCQ-XLlUTKiq"),
      getDriveImageUrl("https://drive.google.com/open?id=14CeC54PEJITPwXkz0dC1i43ncbWo3SrY"),
      getDriveImageUrl("https://drive.google.com/open?id=1A_dblEpLEvUFtQCFXxGG4nExAl2ORRJu"),
      getDriveImageUrl("https://drive.google.com/open?id=1cSNvML1YWhCUM7Rp4uu_w4HVR0FVAZ5x"),
      getDriveImageUrl("https://drive.google.com/open?id=1dkWczGn-sSgRyYxmgRm7gRl8vrEk143a"),
      getDriveImageUrl("https://drive.google.com/open?id=1aXcgwhYQBv4oT9TX-Fxrv2U032Pjem8H"),
      getDriveImageUrl("https://drive.google.com/open?id=1TdK_aGof1RbhHgYQNojkjmTIGbCu5YfP")
    ],
    endPrice: 125256000000,
    tanggalLelang: "2026-07-21",
    batasWaktuLelang: "-",
    jamLelang: "14:05 WIB",
  },
        {
    id: "RLI_ELP_0094", // <-- PT. BUMI BERKAH LELUHUR (DEPOK)
    title: "AGUNAN LELANG RUMAH TINGGAL",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Rumah",
    location: "Perumahan Graha Cinere Jalan Kintamani E2/No. 30, Kel. Limo, Kec. Limo, Kota Depok, Jawa Barat",
    provinsi: "Jawa Barat",
    kota: "Depok",
    landArea: 300,
    buildingArea: 232,
    certificateType: "SHM" ,
    description:
    `- 7 menit dari Samsat Cinere
- 7 menit dari Pintu Tol Limo
- 8 menit dari UPN Veteran Jakarta Limo Depok
- 13 menit dari Rumah Sakit Puri Cinere
- 13 menit dari Mall Cinere`,
    status: "Lelang Aktif",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1PXzjHqzqc7yHTIX3ZT2bCXYjCGbgi-cb"),
      getDriveImageUrl("https://drive.google.com/open?id=1JzhcRJyzsHz6hBRas89yye_zImcw0JMk"),
      getDriveImageUrl("https://drive.google.com/open?id=1lFZADNAjkZuYoHXu8iOejaqpxPa7paXE"),
      getDriveImageUrl("https://drive.google.com/open?id=1s0XTesmNF9hR7xITVg2ASpj-K_xv2ZyS"),
      getDriveImageUrl("https://drive.google.com/open?id=1FvdAxOi9at3VxYrelRT7WTSMsKZsZsmF"),
      getDriveImageUrl("https://drive.google.com/open?id=19OS1xagmL_6T6KT9Id6Mcm4V3d-iffyA"),
    ],
    endPrice: 2724000000,
    tanggalLelang: "2027-01-06",
    batasWaktuLelang: "-",
    jamLelang: "09:00 WIB",
  },

        {
    id: "RLI_ELP_0092", // <-- FIKRI NIAM AFIF FAHMI
    title: "AGUNAN LELANG RUMAH TINGGAL",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Rumah",
    location: "Jalan Urip Sumoharjo, Kel. Pohjentrek, Kec. Purworejo, Kota Pasuruan, Jawa Timur",
    provinsi: "Jawa Timur",
    kota: "Pasuruan",
    landArea: 439,
    buildingArea: 802,
    certificateType: "SHM" ,
    description:
    `- 1 menit dari Pasar Kebonagung
- 3 menit dari Tol Pasuruan
- 3 menit dari RSUD Pasuruan Dr. R. Soedarsono
- 5 menit dari Universitas PGRI Wiranegara
- 7 menit dari Alun-Alun Pasuruan`,
    status: "Lelang Aktif",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=15Y2xsv0RU8gM6B4GcZdU3-nkFnP6x6CD"),
      getDriveImageUrl("https://drive.google.com/open?id=1M-Lme95R--iTULl-Dl6AZKK5LLxjelC9"),
      getDriveImageUrl("https://drive.google.com/open?id=1MY7julerDv7Zl6eTzfkhIMUpvR-jsj4q"),
      getDriveImageUrl("https://drive.google.com/open?id=1tNLPowXJd_2jb7c3DTnZjNGQ-LlDwFKw"),
      getDriveImageUrl("https://drive.google.com/open?id=19OSisEfueag0ZM8VKcJISo1WaUQkBcT6")
    ],
    endPrice: 2446000000,
    tanggalLelang: "2026-11-12",
    batasWaktuLelang: "-",
    jamLelang: "10:15 WIB",
  },
      {
    id: "RLI_ELP_0091", // <-- Agus Yulianto
    title: "AGUNAN LELANG TOKO",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Rumah",
    location: "Jalan Raya Puntir, Desa Martopuro, Kec. Purwosari, Kab. Pasuruan",
    provinsi: "Jawa Timur",
    kota: "Pasuruan",
    landArea: 376,
    buildingArea: 200,
    certificateType: "SHM" ,
    description:
    `- 4 menit dari SMKN 1 Purwosari
- 9 menit dari Kebun Raya Purwodadi
- 10 menit dari Purwodadi Toll Plaza
- 10 menit dari Universitas Yudharta Pasuruan
- 11 menit dari Puskesmas Purwodadi`,
    status: "Lelang Aktif",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=14EXnNTXM3C9E9mjCcrGS7IYlyVavjuqa"),
      getDriveImageUrl("https://drive.google.com/open?id=1FJ54KDkLVlZMR70HOIYs-L8KbPX-f6Fa"),
      getDriveImageUrl("https://drive.google.com/open?id=1OYQRgUSRZ2dLeTo6VRzxRnLou_eLINse")
    ],
    endPrice: 535000000,
    tanggalLelang: "2026-07-22",
    batasWaktuLelang: "-",
    jamLelang: "11:00 WIB",
  },
    {
    id: "RLI_ELP_0090", // <-- Beni Lasmono
    title: "AGUNAN LELANG RUMAH TINGGAL",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Rumah",
    location: "Jalan Wiyung 1 No. 9A, RT.01 RW.02, Kel. Wiyung, Kec. Wiyung, Kota Surabaya, Jawa Timur",
    provinsi: "Jawa Timur",
    kota: "Surabaya",
    landArea: 247,
    buildingArea: 245,
    certificateType: "SHM" ,
    description:
    `- 4 menit dari Puskesmas Wiyung 
- 6 menit dari SDN 1 Kedurus
- 7 menit dari Gerbang Tol Gunung Sari 2
- 11 menit dari Universitas Negeri Surabaya
- 12 menit dari Pakuwon Mall Surabaya`,
    status: "Lelang Aktif",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=13cb05sR9WMyrmnKo637al-GO5jm6D5tf"),
      getDriveImageUrl("https://drive.google.com/open?id=1dKIjITwRXcg4BiMClaoVWVBR1MR_WAAO"),
      getDriveImageUrl("https://drive.google.com/open?id=1nGjlN86FzlFQzoqQVrzlJvFSR-KAcxII")
    ],
    endPrice: 1210000000,
    tanggalLelang: "2026-09-30",
    batasWaktuLelang: "-",
    jamLelang: "10:30 WIB",
  },
  {
    id: "RLI_ELP_0089", // <-- Beni Lasmono
    title: "AGUNAN LELANG RUMAH TINGGAL",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Rumah",
    location: "Jalan Wiyung 1 No. 7, RT.01 RW.02, Kel. Wiyung, Kec. Wiyung, Kota Surabaya, Jawa Timur",
    provinsi: "Jawa Timur",
    kota: "Surabaya",
    landArea: 248,
    buildingArea: 209,
    certificateType: "SHM" ,
    description:
    `- 4 menit dari Puskesmas Wiyung 
- 6 menit dari SDN 1 Kedurus
- 7 menit dari Gerbang Tol Gunung Sari 2
- 11 menit dari Universitas Negeri Surabaya
- 12 menit dari Pakuwon Mall Surabaya`,
    status: "Lelang Aktif",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1XnTnDiiTQbVwSMLqre_TK6uT878qrZT0"),
      getDriveImageUrl("https://drive.google.com/open?id=1gAyLMa1GvQ94IpXyAj1qgQX_fGB1509p"),
      getDriveImageUrl("https://drive.google.com/open?id=17X6ZEqLUiiiOOZr44BhCQ5qNCN6h32A_")
    ],
    endPrice: 1187000000,
    tanggalLelang: "2026-09-30",
    batasWaktuLelang: "-",
    jamLelang: "10:30 WIB",
  },
                {
    id: "RLI_ELP_0088", // <-- PT. BAHTERA ARUNG SAMUDERA
    title: "AGUNAN LELANG RUMAH TINGGAL",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Rumah",
    location: "Jalan Kartini V No. 11C, Kelurahan Kartini, Kecamatan Sawah Besar, Jakarta Pusat, Provinsi DKI Jakarta",
    provinsi: "DKI Jakarta",
    kota: "Jakarta Pusat",
    landArea: 192,
    buildingArea: 235,
    certificateType: "SHM" ,
    description:
    `- 4 menit dari RSUD Sawah Besar 
- 5 menit dari Stasiun Sawah Besar
- 6 menit dari Pos Bloc Jakarta
- 10 menit dari Monumen Nasional
- 12 menit dari Jakarta International Expo`,
    status: "Lelang Aktif",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1u42iyOpycl6HOXLznkWhPhje0xgAFMpG"),
      getDriveImageUrl("https://drive.google.com/open?id=10cA8hUbq4m9KCuXQKtk3ik_hwvt2hv25"),
      getDriveImageUrl("https://drive.google.com/open?id=19865fB7yRApNO5jVMXMvaHTwWgv1eKhy"),
      getDriveImageUrl("https://drive.google.com/open?id=1Jrap77LMyhM4QbknjB1CyUsQXvlt09by"),
      getDriveImageUrl("https://drive.google.com/open?id=1vESseIhp9kBZcnnzmnvWQB6gQj9e4_cS")
    ],
    endPrice: 2721842780,
    tanggalLelang: "2026-07-21",
    batasWaktuLelang: "-",
    jamLelang: "14:35 WIB",
  },
              {
    id: "RLI_ELP_0087", // <-- YOGI PRASETYA WARDHANA
    title: "AGUNAN LELANG RUMAH TINGGAL",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Rumah",
    location: "Jalan Wukir Gang IV No. 45 RT. 001  RW. 001, Kel. Temas, Kec. Batu, Kota Batu, Provinsi Jawa Timur",
    provinsi: "Jawa Timur",
    kota: "Batu",
    landArea: 198,
    buildingArea: 198,
    certificateType: "SHM" ,
    description:
    `- 1 menit dari Lippo Plaza Batu
- 4 menit dari SMA Negeri 1 Batu
- 5 menit dari Alun-Alun Batu
- 5 menit dari Jawa Timur Park 1
- 6 menit dari RSUD Karsa Husada Batu`,
    status: "Lelang Aktif",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1RxSkLVq-vXC5WN-I5ZHdR9fm8ZgBAPKH"),
      getDriveImageUrl("https://drive.google.com/open?id=1-h0L10wTkAHx8N63rKCNb75IpTVvKe3B"),
      getDriveImageUrl("https://drive.google.com/open?id=1beMU-9tjhgzzbaijTi9sG-iFvs8iho3Q")
    ],
    endPrice: 559500000,
    tanggalLelang: "2026-09-30",
    batasWaktuLelang: "-",
    jamLelang: "10:30 WIB",
  },
                {
    id: "RLI_ELP_0086", // <-- PRIHATIN
    title: "SEGERA LELANG RUMAH TINGGAL",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Rumah",
    location: "Jl. Memberamo No. 6A RT. 002 RW. 014, Kel. Bunulrejo, Kec. Blimbing, Kota Malang",
    provinsi: "Jawa Timur",
    kota: "Malang",
    landArea: 244,
    buildingArea: 216,
    certificateType: "SHM" ,
    description:
    `- 4 menit dari Rumah Sakit Umum Lavalette
- 6 menit dari Stasiun Kota Malang
- 6 menit dari Pasar Klojen Malang
- 9 menit dari Alun Alun Malang
- 12 menit dari Gerbang Tol Kota Malang City`,
    status: "Lelang Segera",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1icjuZPWlpnaArD4hVOy9svwMzo-Fc6nk"),
      getDriveImageUrl("https://drive.google.com/open?id=11gD-6OTTMCHgEKyeXbdp-5l-hxrWYtc6"),
      getDriveImageUrl("https://drive.google.com/open?id=18ZQOPSv-HPdrQ56Ka7gopEr1NnOubrqE")
    ],
    endPrice: 1181800000,
    tanggalLelang: "-",
    batasWaktuLelang: "-",
  },
            {
    id: "RLI_ELP_0084", // <-- EKO HANDOYO
    title: "AGUNAN LELANG WORKSHOP (BENGKEL)",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Tanah dan Bangunan",
    location: "Jl. Jayanegara 1, Desa Banjaragung, Kec. Puri, Kab. Mojokerto",
    provinsi: "Jawa Timur",
    kota: "Mojokerto",
    landArea: 606,
    buildingArea: 606,
    certificateType: "SHM" ,
    description:
    `- 1 menit dari SMAN 1 Puri Mojokerto
- 3 menit dari IHC Rumah Sakit Gatoel
- 6 menit dari Sunrise Mall
- 8 menit dari Alun-Alun Mojokerto
- 15 menit dari Gerbang Tol Gedeg`,
    status: "Lelang Aktif",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1ca2V_WE_2pzy7c2AhBDu7roOZ8ovt9oy"),
      getDriveImageUrl("https://drive.google.com/open?id=1UE2zYgM1LXG0yjoXnZBoEKDG7oWmYKY5"),
      getDriveImageUrl("https://drive.google.com/open?id=1oeJPJDGKBdZl4N5sFg6tlgH2qfEBMhAf"),
      getDriveImageUrl("https://drive.google.com/open?id=1AmVmumZxjpM7OHHGoe1vQyFDnkgXtkWt"),
      getDriveImageUrl("https://drive.google.com/open?id=15qDoEetG4VjT-ZkRYqJw0VJ8Ja7hJil0"),
      getDriveImageUrl("https://drive.google.com/open?id=1k_nSuafSMtMjtoG9fazdK-feFuMjnfyR"),
      getDriveImageUrl("https://drive.google.com/open?id=1E2o_PLMO-px260Q0SJSUMpR7n5QM2OYm"),
      getDriveImageUrl("https://drive.google.com/open?id=1fusRxB96g4mI2WINgu8W2GRosBG3mJ6c"),
      getDriveImageUrl("https://drive.google.com/open?id=1IZYjfDNfgz_Ydeh58l9BjJ5hGbqvYtDE")
    ],
    endPrice: 3344000000,
    tanggalLelang: "2026-08-21",
    batasWaktuLelang: "-",
    jamLelang: "10:00 WIB",
  },
          {
    id: "RLI_ELP_0082", // <-- PT. ARTHA TEKNIK ABADI
    title: "AGUNAN LELANG UNIT APARTEMEN",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Apartemen",
    location: "Kondominium Golf Karawaci, Tower Richmond Lantai 2 No. R.02.A, Jl. Boulevard Palem Raya, Kel. Kelapa Dua, Kec. Kelapa Dua, Kab. Tangerang, Banten",
    provinsi: "Banten",
    kota: "Tangerang",
    landArea: 0,
    buildingArea: 96,
    certificateType: "SHMASRS" ,
    description:
    `- 2 menit dari Universitas Pelita Harapan
- 3 menit dari Rumah Sakit Siloam Karawaci
- 3 menit dari Supermall Karawaci
- 4 menit dari Gerbang Tol Karawaci Barat
- 4 menit dari Imperial Klub Golf`,
    status: "Lelang Aktif",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=18WeZZd0koIIIzVUNZowhYP8h2TCLlDGT"),
      getDriveImageUrl("https://drive.google.com/open?id=1CXah7RBkJLpKAMpXFpZUw_3dPg0HLCLL"),
      getDriveImageUrl("https://drive.google.com/open?id=1GrswtfonXetz3u-u6w0YPYhlJ8_DL8wc"),
      getDriveImageUrl("https://drive.google.com/open?id=1ss8LQjFHWGqT_nxeTrX45Qk1CpSqWJgi")
    ],
    endPrice: 501100000,
    tanggalLelang: "2026-12-08",
    batasWaktuLelang: "-",
    jamLelang: "10:30 WIB",
  },

          {
    id: "RLI_ELP_0081", // <-- PT. ARTHA TEKNIK ABADI 1
    title: "AGUNAN LELANG RUMAH TINGGAL",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Rumah",
    location: "Taman Beverly Golf, Jl. Danau Semayang No. 2, Kel. Bencongan Indah, Kec. Kelapa Dua, Kab. Tangerang, Banten",
    provinsi: "Banten",
    kota: "Tangerang",
    landArea: 512,
    buildingArea: 352,
    certificateType: "SHM" ,
    description:
    `- 4 menit dari Rumah Sakit Siloam Karawaci
- 4 menit dari Supermall Karawaci
- 4 menit dari Universitas Pelita Harapan
- 4 menit dari Gerbang Tol Karawaci Barat
- 5 menit dari Imperial Klub Golf`,
    status: "Lelang Aktif",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1vsWG0O7wAsUB6oLruRgyn-ssd6CTLoi-"),
      getDriveImageUrl("https://drive.google.com/open?id=15Gl_tFgO_GsD_63K1nrBEdMa93OwSB9X"),
      getDriveImageUrl("https://drive.google.com/open?id=1FudDFFJKE5JD0mkYfQJ4mk14zam7ujAf"),
      getDriveImageUrl("https://drive.google.com/open?id=1NuGJD2tiI0hQJ9hWZ6W2684NP9OUFNfD"),
      getDriveImageUrl("https://drive.google.com/open?id=1TOl7MJ9itW6V-3Ok-mOAW245TZDPdYF6"),
      getDriveImageUrl("https://drive.google.com/open?id=1rTB0MnouCAVOTN7rnTTU2phfkB4JCPEM")
    ],
    endPrice: 5636100000,
    tanggalLelang: "2026-12-08",
    batasWaktuLelang: "-",
    jamLelang: "10:30 WIB",
  },

      {
    id: "RLI_ELP_0080", // <-- PT. ADONG HALIMUN KONTRAKTOR
    title: "SEGERA LELANG TANAH DAN BANGUNAN",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Tanah dan Bangunan",
    location: "Perumahan Wonowaru Residence, Kelurahan Tlogowaru, Kecamatan Kedungkandang, Kota Malang, Provinsi Jawa Timur",
    provinsi: "Jawa Timur",
    kota: "Malang",
    landArea: 8.393,
    buildingArea: 812,
    certificateType: "SHM dan SHGB" ,
    description:
    `- 1 menit dari Politeknik Kota Malang
- 1 menit dari SMKN 10 Malang
- 5 menit dari RSUD Kota Malang
- 17 menit dari Alun-Alun Malang
- 20 menit dari Mall Olympic Garden (MOG)`,
    status: "Lelang Segera",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1GzixIveYrXclbVlgyV7CMPkeXYu5cLZq"),
      getDriveImageUrl("https://drive.google.com/open?id=1Kxir4h-Mh9D9zwyXtqhsGXSEx8lVvb_n"),
      getDriveImageUrl("https://drive.google.com/open?id=1-diTj0aZFY9Sse2Ct--LHuGv03mq-yGq"),
      getDriveImageUrl("https://drive.google.com/open?id=13DuvAZbYwClEcdcNvOg-VoBbnP6GTwcQ"),
      getDriveImageUrl("https://drive.google.com/open?id=1xcHmldlt8V7BI5JWm3dPAz2SlniEkF44"),
      getDriveImageUrl("https://drive.google.com/open?id=1KbYvqQNR8u4uHRzAlqIeQTD-IyjFvNid"),
      getDriveImageUrl("https://drive.google.com/open?id=10gxX_nD_xwOwjbRmR-C1FI2hTHttVCPu"),
      getDriveImageUrl("https://drive.google.com/open?id=1-hbipl39bZD2LWRPkfsS-i_6Dz8iaeuD"),
      getDriveImageUrl("https://drive.google.com/open?id=1z8FDEApJG0vqjfSVUU0NKpBxiX3dmXjp"),
      getDriveImageUrl("https://drive.google.com/open?id=1ZhQRXRPYvbGLlo0GkFxYuFmXNqvVssYk")
    ],
    endPrice: 24451000000,
    tanggalLelang: "-",
    batasWaktuLelang: "-",
  },

    {
    id: "RLI_ELP_0079", // <-- ERLIN WIDYA SITORUS 
    title: "AGUNAN LELANG RUMAH VILLA",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Villa",
    location: "Jalan Melang Kaja I (Masuk) Desa Kutuh, Kecamatan Kuta Selatan, Kabupaten Badung, Provinsi Bali.",
    provinsi: "Bali",
    kota: "Badung",
    landArea: 200,
    buildingArea: 231,
    certificateType: "SHM",
    description:
    `- 5 menit dari SMA Negeri 1 Kuta Selatan
      -	10 menit dari Universitas Udayana
      - 12 menit dari Garuda Wisnu Kencana Cultural Park
      - 12 menit dari Pantai Pandawa
      - 12 menit dari Rumah Sakit Umum Bali Jimbaran`,
    status: "Lelang Aktif",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=13Ljd8qk_VJ2EiEq3z0ME845ERFUC3g7f"),
      getDriveImageUrl("https://drive.google.com/open?id=1djyIuywltJupqxdXqOKKrscH0dG2Osxf"),
      getDriveImageUrl("https://drive.google.com/open?id=1rcKaLoEjtCqA2GlXYbFHW06vJORMjN83"),
      getDriveImageUrl("https://drive.google.com/open?id=1g7q7QrczGTZx_y6hUaey_bs_iIZbzFLd"),
      getDriveImageUrl("https://drive.google.com/open?id=1FbusFIDyYiKSTTBGB-sPryROwEZMtmZ8"),
      getDriveImageUrl("https://drive.google.com/open?id=1RQsLjClLuJfMW-Ql8BprW657DfZJlQQU"),
      getDriveImageUrl("https://drive.google.com/open?id=1X_JLV8Ung4lx09aoU26an7wI9l7AzZ6c"),
      getDriveImageUrl("https://drive.google.com/open?id=1idvYumb0Bx1ZPv2h-OCojWw_E2hydgMn")
    ],
    endPrice: 2120000000,
    tanggalLelang: "2027-01-20",
    batasWaktuLelang: "-",
    jamLelang: "09:20 WIB",
  },

  {
    id: "RLI_ELP_0078", // <-- BUDI SETIAWAN  
    title: "AGUNAN LELANG RUMAH VILLA",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Villa",
    location: "Jalan Blong Keker Super Blok A Villa Jabu 2 No. 9, Kelurahan  Jimbaran, Kecamatan Kuta Selatan, Kabupaten Badung",
    provinsi: "Bali",
    kota: "Badung",
    landArea: 200,
    buildingArea: 162,
    certificateType: "SHM",
    description:
    `- 6 menit dari Garuda Wisnu Kencana Cultural Park
      -	10 menit dari Asian Intercultural School Bali
      - 11 menit dari Universitas Udayana
      - 11 menit dari Pantai Jimbaran
      - 14 menit dari Rumah Sakit Umum Bali Jimbaran`,
    status: "Lelang Aktif",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1p9DUJ0J4omD_5zngA_hQLXZTg5YWddsF"),
      getDriveImageUrl("https://drive.google.com/open?id=12JIOIgZbvys-yh0ZnNc1idzhWMGGaFNa"),
      getDriveImageUrl("https://drive.google.com/open?id=1ZQsY1EjXmtIJ1qJEhyEczKQYnJL9I2Fi"),
      getDriveImageUrl("https://drive.google.com/open?id=18PT_sNaeQ7w7dDdPAh2NAyAq0-f1AFsO"),
      getDriveImageUrl("https://drive.google.com/open?id=1upjlCWARyGl0NPJriVBy_gRL6Bav3B91"),
      getDriveImageUrl("https://drive.google.com/open?id=1Oue4SCKvgJyNhyrhdxQIVxr165z77O32")
    ],
    endPrice: 2225000000,
    tanggalLelang: "2027-01-20",
    batasWaktuLelang: "-",
    jamLelang: "09:00 WIB",
  },

  {
    id: "RLI_ELP_0077", // <-- M. RAGIL BUDI SULISTYO 
    title: "AGUNAN LELANG RUMAH TINGGAL",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Rumah",
    location: "Jalan Tukad Jinah (Masuk) Desa Ungasan, Kecamatan Kuta Selatan, Kabupaten Badung, Provinsi Bali.",
    provinsi: "Bali",
    kota: "Badung",
    landArea: 196,
    buildingArea: 153,
    certificateType: "SHM",
    description:
    `- 7 menit dari SD Negeri 7 Ungasan
      -	9 menit dari Pantai Pandawa
      - 10 menit dari Garuda Wisnu Kencana Cultural Park
      - 14 menit dari Universitas Udayana
      - 16 menit dari Rumah Sakit Umum Bali Jimbaran`,
    status: "Lelang Aktif",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=15S4uyVafvYPXU0Qr6rAVs6FqQtonEZUi"),
      getDriveImageUrl("https://drive.google.com/open?id=1TH6Gq8xOKIIe3SB7_prvUII2Q5fGHo42"),
      getDriveImageUrl("https://drive.google.com/open?id=1ktwx_-3zTUop6_YnXJsEYomY7LGeoFPx"),
      getDriveImageUrl("https://drive.google.com/open?id=1LGcKTFkC8dzCOpwrRFvP8bi2kvcZFNdB"),
      getDriveImageUrl("https://drive.google.com/open?id=1KV9UX5pIWHnshoE3ZJuLTu_s_jzettK_"),
      getDriveImageUrl("https://drive.google.com/open?id=11z8cu0QztyrsGFdAyGY3aIW5zGVTO6Zn"),
      getDriveImageUrl("https://drive.google.com/open?id=1nja4J8tGoqggllBeOAqg5o_SQ1c44ag2"),
      getDriveImageUrl("https://drive.google.com/open?id=1QPW8LSw_qjOyA-_eoDJXgObOR3iQK7JC"),
      getDriveImageUrl("https://drive.google.com/open?id=1Ucx_BH9rN17wC1dA3hr3IPMR8LYp4Hl-"),
      getDriveImageUrl("https://drive.google.com/open?id=18-xasRnbz9623Fd1PFLYc6g9GahOA2ZQ")
    ],
    endPrice: 1932000000,
    tanggalLelang: "2027-01-20",
    batasWaktuLelang: "-",
    jamLelang: "09:30 WIB",
  },

  {
    id: "RLI_ELP_0076", // <-- HAYATI KAMELIA 
    title: "AGUNAN LELANG RUMAH VILLA",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Villa",
    location: "Jalan Pura Batu Pageh (Masuk) Desa Ungasan, Kecamatan Kuta Selatan, Kabupaten Badung, Provinsi Bali. ",
    provinsi: "Bali",
    kota: "Badung",
    landArea: 195,
    buildingArea: 167,
    certificateType: "SHM",
    description:
    `- 7 menit dari SD Negeri 7 Ungasan
      -	9 menit dari Pantai Pandawa
      - 10 menit dari Garuda Wisnu Kencana Cultural Park
      - 14 menit dari Universitas Udayana
      - 16 menit dari Rumah Sakit Umum Bali Jimbaran`,
    status: "Lelang Aktif",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1R82uA2nv5a-nK9MXNutVjwsi37ll7JxG"),
      getDriveImageUrl("https://drive.google.com/open?id=1jpzaYKq3ZUBFeuCd02DEa0m9S52jYo1Z"),
      getDriveImageUrl("https://drive.google.com/open?id=1W7thXx7I8ParHCPBQfgZz2oBn_Hcjwp0"),
      getDriveImageUrl("https://drive.google.com/open?id=1IQd9rNvOZRMx4phiHAYm4Z86_7OZWvvp"),
      getDriveImageUrl("https://drive.google.com/open?id=1UVtWohBr2WAarfIoHCQc5M6UMlD7Itg5"),
      getDriveImageUrl("https://drive.google.com/open?id=1MbkShqtrz27hs1HU3NI0N7I1o8RaBykR"),
      getDriveImageUrl("https://drive.google.com/open?id=14AzA8HblgwdSuUwq8RMw2rRKJLEvxkdP"),
      getDriveImageUrl("https://drive.google.com/open?id=14Gc198xslU8ciAro25LTZj_4nKxSnMxz"),
      getDriveImageUrl("https://drive.google.com/open?id=1V3sUfRg2MPQdSPhqqFE7ac5N2lgGHY7g")
    ],
    endPrice: 1946000000,
    tanggalLelang: "2027-01-20",
    batasWaktuLelang: "-",
    jamLelang: "09:10 WIB",
  },

  {
    id: "RLI_ELP_0075",
    title: "AGUNAN LELANG TANAH KOSONG",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Tanah",
    location: "Desa Tlogowaru, Kecamatan Merakurak, Kabupaten Tuban, Propinsi Jawa Timur",
    provinsi: "Jawa Timur",
    kota: "Tuban",
    landArea: 2325,
    buildingArea: 0,
    certificateType: "SHM",
    description:
    `- 2 menit dari SMKN 3 Tuban
      -	3 menit dari Pasar Temandang
      - 6 menit dari Puskesmas Temandang
      - 12 menit ke Wisata Silowo Merakurak
      - 19 menit Kampus C - IIK NU Tuban`,
    status: "Lelang Aktif",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1RBBAf_fhUB8TPU2YrPvd_BqWmGglgGC-"),
      getDriveImageUrl("https://drive.google.com/open?id=1H-Z8Y7GuXM-o0eDtlUfRzdAWAaRqlXtx"),
      getDriveImageUrl("https://drive.google.com/open?id=166OfrYUNiIvQ-ba5VTvR-fhr4JdMKhk2"),
      getDriveImageUrl("https://drive.google.com/open?id=1plNie6h3SVIHpmfL099Dvb0f9RWwo1rT"),
      getDriveImageUrl("https://drive.google.com/open?id=1Hltvsa26CkgvnvaQXMpKVGVfODxERKav"),
      getDriveImageUrl("https://drive.google.com/open?id=11f6mtdqdZ7hAvKlsls-xuA56cY88oTv_"),
      getDriveImageUrl("https://drive.google.com/open?id=1ygvMGXJXwtozpFNRqXQ0sdlSI2nMOKVp"),
      getDriveImageUrl("https://drive.google.com/open?id=1RyBtLGNfKi4oPTTA00AQUCn1JKSBTu_9"),
      getDriveImageUrl("https://drive.google.com/open?id=1OJuUwUTTt4MFaDg5Qf8f4evWVmKvDFjU")
    ],
    endPrice: 358050000,
    tanggalLelang: "2026-02-25",
    batasWaktuLelang: "-",
    jamLelang: "10:15 WIB",
  },


      {
    id: "RLI_ELP_0074", // Nusya
    title: "AGUNAN LELANG TANAH KOSONG",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Tanah",
    location: "Desa Tlogowaru, Kecamatan Merakurak, Kabupaten Tuban, Propinsi Jawa Timur",
    provinsi: "Jawa Timur",
    kota: "Tuban",
    landArea: 4700,
    buildingArea: 0,
    certificateType: "SHM",
    description:
    `- 2 menit dari SMKN 3 Tuban
      -	4 menit dari Pasar Temandang
      - 6 menit dari Puskesmas Temandang
      - 14 menit ke Wisata Silowo Merakurak
      - 20 menit Kampus C - IIK NU Tuban`,
    status: "Lelang Aktif",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=14yTKnc4jP3RupzNDbxBAgYW5AQtdJoS6"),
      getDriveImageUrl("https://drive.google.com/open?id=1M_rrLUsi9iF2Y5wTL8hsQNDVvI5rumoE"),
      getDriveImageUrl("https://drive.google.com/open?id=1fWr1X8kSocUlcoxwCzO_Ee3-64J5g-Ci")
    ],
    endPrice: 330000000,
    tanggalLelang: "2026-05-12",
    batasWaktuLelang: "-",
    jamLelang: "10:15 WIB",
  },

    {
    id: "RLI_ELP_0073",
    title: "AGUNAN LELANG RUMAH TINGGAL",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Rumah",
    location: "Desa Tlogowaru, Kecamatan Merakurak, Kabupaten Tuban, Propinsi Jawa Timur",
    provinsi: "Jawa Timur",
    kota: "Tuban",
    landArea: 332,
    buildingArea: 257,
    certificateType: "SHM",
    description:
    `- 2 menit dari SMKN 3 Tuban
      -	4 menit dari Pasar Temandang
      - 6 menit dari Puskesmas Temandang
      - 13 menit ke Wisata Silowo Merakurak
      - 19 menit Kampus C - IIK NU Tuban`,
    status: "Lelang Aktif",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1Z6orVZBuTXi6yo3snf9gdg81DpyEl6B7"),
      getDriveImageUrl("https://drive.google.com/open?id=1mUsUSZbIomMbtvJ5mx_XZwBcs0vubyqC"),
      getDriveImageUrl("https://drive.google.com/open?id=1Fnh8Up-Ry2j2QzgkTqvVmEFlxHJGSiqf"),
      getDriveImageUrl("https://drive.google.com/open?id=1uoGHkHDumCPMJbXZMlhZFj7CKQnojyt9"),
      getDriveImageUrl("https://drive.google.com/open?id=1f1ivFhMBi_YrnG-3Sdh83L7J8axtwjLE"),
      getDriveImageUrl("https://drive.google.com/open?id=1eW_ouB8c9VU6Xh48kqQYqdWrTrUBPKvL"),
      getDriveImageUrl("https://drive.google.com/open?id=1cAbJbeWJIGfjjTNb0d0LPmsEFooJnknT"),
      getDriveImageUrl("https://drive.google.com/open?id=1w7_tx4hxFsXctcEbzSqbnVlMEU0nL2XE"),
      getDriveImageUrl("https://drive.google.com/open?id=1PfyaywiK6IB9klcHS8pwj5yy7AtsN08a"),
      getDriveImageUrl("https://drive.google.com/open?id=11-cQW93CgRe_2Q3CjksjxEikIRVkdo7M"),
    ],
    endPrice: 287000000,
    tanggalLelang: "2026-02-25",
    batasWaktuLelang: "-",
    jamLelang: "10:15 WIB",
  },
     {
    id: "RLI_ELP_0071",
    title: "AGUNAN LELANG RUMAH TINGGAL", // <-- Trinata
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Rumah",
    location: "Desa Tasikmadu, Kec. Palang, Kab. Tuban, Jawa Timur",
    provinsi: "Jawa Timur",
    kota: "Tuban",
    landArea: 206,
    buildingArea: 179,
    certificateType: "SHM",
    description:
    `- 3 menit dari Pantai Kelapa Tuban
      -	4 menit dari Puskesmas Sumurgung
      - 7 menit dari Universitas Terbuka Tuban
      - 7 menit dari SMA Negeri 1 Tuban
      - 8 menit dari Citimall Tuban`,
    status: "Lelang Aktif",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1yyCRUEmx7g8A4Vp33dxQGBjccKY6Cn2N"),
      getDriveImageUrl("https://drive.google.com/open?id=1jXJGnBq5M47v_dbSuCOUp0enNlmphkMz"),
      getDriveImageUrl("https://drive.google.com/open?id=1wkZ3MQADp_7gfDueO8ADyqAPVW3NGtVl"),
      getDriveImageUrl("https://drive.google.com/open?id=15SNIQLWGC_KZ60KllBdNagqI6o1Rgs9K")
    ],
    endPrice: 400000000,
    tanggalLelang: "2026-08-19",
    batasWaktuLelang: "-",
    jamLelang: "10:15 WIB",
  },

     {
    id: "RLI_ELP_0070", // M. ASief Rumah
    title: "AGUNAN LELANG RUMAH TINGGAL",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Rumah",
    location: "Desa Lajokidul, Kecamatan Singgahan, Kabupaten Tuban, Jawa Timur",
    provinsi: "Jawa Timur",
    kota: "Tuban",
    landArea: 2434,
    buildingArea: 489,
    certificateType: "SHM",
    description:
    `- 7 menit dari Pasar Ngrojo
      -	8 menit dari RS. Graha Husada Singgahan
      - 8 menit dari SMPN 1 Bangilan
      - 14 menit dari Air Terjun Nglirip
      - 17 menit dari Sumber Mata Air Krawak`,
    status: "Lelang Aktif",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1qMq_sZaLgMqVrRa44jb2TzXSng20anKM"),
      getDriveImageUrl("https://drive.google.com/open?id=1UMi9cO0FoMY4V3JULoDPVzyh4RMR7s7k"),
      getDriveImageUrl("https://drive.google.com/open?id=1moBl6j1mrCgQXNj25XJdr-FM6KYW3Kxi"),
      getDriveImageUrl("https://drive.google.com/open?id=1Lro1Fhlbs-_3Glak1BgiP0VJCxccNgE5"),
      getDriveImageUrl("https://drive.google.com/open?id=19UKzgqiUAnh9piPrq-IyeWWSR26xP18c"),
      getDriveImageUrl("https://drive.google.com/open?id=1wlprJSFnLymXW0-vTlfDQNL43YwyZu4Q"),
      getDriveImageUrl("https://drive.google.com/open?id=1ao-A5op_aIoCl44oBhuGt7Ibb7cxXS44"),
      getDriveImageUrl("https://drive.google.com/open?id=1k7aGrOSYsIyxKYXgdxrWRBOatN1iTcfh"),
      getDriveImageUrl("https://drive.google.com/open?id=1W-qwCD4np7SfAf7po93Rqqg2J6ZTwgon"),
      getDriveImageUrl("https://drive.google.com/open?id=1JsVWpbOjhq50YT1hkmSCMWI8HIhDFqP8"),
    ],
    endPrice: 550000000,
    tanggalLelang: "2026-08-19",
    batasWaktuLelang: "-",
    jamLelang: "10:30 WIB",
  },

     {
    id: "RLI_ELP_0069", // <-- M. Asief Sawah
    title: "AGUNAN LELANG TANAH KOSONG",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Tanah",
    location: "Desa Jatisari, Kec. Senori, Kab. Tuban, Jawa Timur",
    provinsi: "Jawa Timur",
    kota: "Tuban",
    landArea: 2434,
    buildingArea: 0,
    certificateType: "SHM",
    description:
    `- 7 menit dari Pasar Ngrojo
      -	8 menit dari RS. Graha Husada Singgahan
      - 8 menit dari SMPN 1 Bangilan
      - 14 menit dari Air Terjun Nglirip
      - 17 menit dari Sumber Mata Air Krawak`,
    status: "Lelang Aktif",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1CWXqCqTHN5vqT3oKnDHW5MfeRXoI3bbu"),
      getDriveImageUrl("https://drive.google.com/open?id=1EhoMY7CSJksSVVAz8kNgvXvs87b7XCcU"),
      getDriveImageUrl("https://drive.google.com/open?id=1JoLUEds3CBrhm281K7q9K-d8kfJaFPJL"),
      getDriveImageUrl("https://drive.google.com/open?id=1l5KzBpnJ4xgjj2NDXMsslXqEbooVTiou"),
      getDriveImageUrl("https://drive.google.com/open?id=19PnaFPBcJ7L2PqGiZoGwFcf5X4Ag3vkj"),
      getDriveImageUrl("https://drive.google.com/open?id=1vc5so1OCJkSQ_5LyFfUbxiUdn4TphXOP")
    ],
    endPrice: 130000000,
    tanggalLelang: "2026-08-19",
    batasWaktuLelang: "-",
    jamLelang: "10:30 WIB",
  },
  
    {
    id: "RLI_ELP_0068", // <-- Mathohir
    title: "AGUNAN LELANG RUMAH",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Rumah",
    location: "Desa Tanjungharjo, Kec. Kapas, Kab. Bojonegoro, Jawa Timur",
    provinsi: "Jawa Timur",
    kota: "Bojonegoro",
    landArea: 281,
    buildingArea: 162,
    certificateType: "SHM",
    description:
    `- 1 menit dari Pasar Tradisional Tanjungharjo
      -	4 menit dari Kebun Raya Wedi
      - 5 menit dari Puskesmas Tanjungharjo
      - 9 menit dari SMA Negeri Model Terpadu
      - 16 menit dari Alun-alun Bojonegoro`,
    status: "Lelang Aktif",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1xehbAgMitL_dOFJTq_UuUWuABV5BigjO"),
      getDriveImageUrl("https://drive.google.com/open?id=1Sms8MfFudnLmOtq4MD9UGgYt4ZjLSzMT"),
      getDriveImageUrl("https://drive.google.com/open?id=1sL9fuTvdB-5VkojzvIL7ekQ3oJjvKEl8"),
      getDriveImageUrl("https://drive.google.com/open?id=1-Zo1Pg4y51SZR6y21qDbj0Tfkp6tuos_"),
      getDriveImageUrl("https://drive.google.com/open?id=1ok28rOB0b7SKiVirq8tjYHIjus-XchWo")
    ],
    endPrice: 375700000,
    tanggalLelang: "2026-3-12",
    batasWaktuLelang: "-",
    jamLelang: "10:45 WIB",
  },

    {
    id: "RLI_ELP_0067",
    title: "AGUNAN LELANG GUDANG",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Gudang",
    location: "Desa Tanjungharjo, Kec. Kapas, Kab. Bojonegoro, Jawa Timur",
    provinsi: "Jawa Timur",
    kota: "Bojonegoro",
    landArea: 3850,
    buildingArea: 590,
    certificateType: "SHM",
    description:
    `- 1 menit dari Puskesmas Tanjungharjo
      -	7 menit dari SMKN 4 Bojonegoro
      - 9 menit dari Gofun Waterpark
      - 10 menit ke RSUD Dr. R. Sosodoro Djatikoesoemo Bojonegoro
      - 11 menit Stasiun Bojonegoro`,
    status: "Lelang Aktif",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1tIgGxUx1aaZaZRHIcaJT20ZvWMztTTzI"),
      getDriveImageUrl("https://drive.google.com/open?id=1lOMeKbzNdkxB8k76UiQac01tt1_prJUC"),
      getDriveImageUrl("https://drive.google.com/open?id=1oS1qR_jMo7u_aK8YoZ9ct4SY1nT_Tm_D"),
      getDriveImageUrl("https://drive.google.com/open?id=1I8pNTHXq393FZWRwzu3OC3KNriX0ik2a"),
      getDriveImageUrl("https://drive.google.com/open?id=1WlM4-fIm0qP3sOflx9htTmTgMULS8Reo"),
      getDriveImageUrl("https://drive.google.com/open?id=1NsvlF-tgzb1irk5xFvPpTWdrHovkMid0")
    ],
    endPrice: 2014500000,
    tanggalLelang: "2026-3-12",
    batasWaktuLelang: "-",
    jamLelang: "10:45 WIB",
  },

   {
    id: "RLI_ELP_0066", // <-- Saudi Tanah
    title: "AGUNAN LELANG TANAH KOSONG",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Tanah",
    location: "Jl. Raya Dlanggu - Pacet, Desa Kalen, Kecamatan Dlanggu, Kabupaten Mojokerto",
    provinsi: "Jawa Timur",
    kota: "Mojokerto",
    landArea: 2996,
    buildingArea: 0,
    certificateType: "SHM",
    description:
    `- 3 menit dari Puskesmas Gondang
      -	3 menit dari SMAN 1 Gondang Mojokerto
      - 4 menit dari Pasar Pohjejer
      - 5 menit dari Wisata Air Padi Park
      - 6 menit dari Wisata Air Balekambang`,
    status: "Lelang Aktif",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1fHQF6OLOvzTmJBlg5nEvFwNdhwzrshWi"),
      getDriveImageUrl("https://drive.google.com/open?id=1z7P76YS3S1t8Pba7_AyriIKjvhd3EWCj"),
      getDriveImageUrl("https://drive.google.com/open?id=1e_OrfWTfyNjq0u4VaiRpXa0XTMQ4m1Oo"),
      getDriveImageUrl("https://drive.google.com/open?id=1UjtF7mV94mBZryhtLgPoiRwQOUyWN8BG")
    ],
    endPrice: 675000000,
    tanggalLelang: "2026-04-15",
    batasWaktuLelang: "-",
    jamLelang: "11:00 WIB",
  },

     {
    id: "RLI_ELP_0065", // <-- Saudi Showroom
    title: "AGUNAN LELANG TOKO DAN SHOWROOM",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Rumah",
    location: "Jl. Raya Dlanggu - Pacet, Dusun Kalang RT 04 RW 04, Desa Kalen, Kecamatan Dlanggu, Kabupaten Mojokerto",
    provinsi: "Jawa Timur",
    kota: "Mojokerto",
    landArea: 7560,
    buildingArea: 684,
    certificateType: "SHM",
    description:
    `- 3 menit dari Puskesmas Gondang
      -	3 menit dari SMAN 1 Gondang Mojokerto
      - 4 menit dari Pasar Pohjejer
      - 5 menit dari Wisata Air Padi Park
      - 6 menit dari Wisata Air Balekambang`,
    status: "Lelang Aktif",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1mm06tcFwysDT08LrQl7k7n6N0aY9dAsd"),
      getDriveImageUrl("https://drive.google.com/open?id=17dyNMx5j5R57L1z3uxOWITct6a52xfLW"),
      getDriveImageUrl("https://drive.google.com/open?id=1z7yDUBlIiQ1ntHOZmUq8dUiOxgJfFpAx"),
      getDriveImageUrl("https://drive.google.com/open?id=1423M9LyOqFCs9tUIQJF8jw7NNgh1GvwP"),
      getDriveImageUrl("https://drive.google.com/open?id=17D0d3_2Zvr7KcmLrZNNlXjhFMyuXRNWk"),
      getDriveImageUrl("https://drive.google.com/open?id=1f6oFq0U3o_vaUzPW8Hz1nsjrhcxGqhq4"),
      getDriveImageUrl("https://drive.google.com/open?id=1w9lpmtCLiCVG40k4kQ2dju7GXEUkzbFB"),
      getDriveImageUrl("https://drive.google.com/open?id=1EOwuVqY_vqm7w5j-ZUXsDhSzaT-QgT49"),
      getDriveImageUrl("https://drive.google.com/open?id=18dU2Cvgtr6u8IGb4GP0M4MN5nPcDvjAB"),
      getDriveImageUrl("https://drive.google.com/open?id=1tv6abYkp992x2WN0rmuTdzDuBbt8SqCz")
    ],
    endPrice: 3350000000,
    tanggalLelang: "2026-04-15",
    batasWaktuLelang: "-",
    jamLelang: "11:00 WIB",
  },

      {
    id: "RLI_ELP_0064",
    title: "SEGERA LELANG TANAH KOSONG",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Tanah",
    location: "Desa Kepuhpandak, Kecamatan Kutorejo, Kabupaten Mojokerto",
    provinsi: "Jawa Timur",
    kota: "Mojokerto",
    landArea: 6180,
    buildingArea: 0,
    certificateType: "SHM",
    description:
    `- 1 menit dari Pasar Kebon
      -	5 menit dari SD Negeri Karangasem
      - 11 menit dari Rumah Sakit Sido Waras
      - 14 menit dari Stadion Gelora Gajah Mada
      - 14 menit dari Kolam Renang Vanda Tirta`,
    status: "Lelang Segera",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1oBgCxYHjaAypdiPugxQAAOxz9_VgTWw8"),
      getDriveImageUrl("https://drive.google.com/open?id=1Bfr9-4Vj7NVIpKWexoXYMStqJnGX18e3"),
      getDriveImageUrl("https://drive.google.com/open?id=1JwXzpNjxm9sIkiXdodMYAArlO23kFQ8x"),
      getDriveImageUrl("https://drive.google.com/open?id=1Cg0MiEltcfKwmcybJg411s7iJscMJIVr"),
      getDriveImageUrl("https://drive.google.com/open?id=1WOozfNiAG2d2Oa0m0LpL3waf9CONJcQ_"),
      getDriveImageUrl("https://drive.google.com/open?id=1t77UAnJxAp9Kdo_ob-93CLTDp8FMRmyE")
    ],
    endPrice: 923280000,
    tanggalLelang: "-",
    batasWaktuLelang: "-",
  },

      {
    id: "RLI_ELP_0063",
    title: "SEGERA LELANG TANAH KOSONG",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Tanah",
    location: "Desa Kepuhpandak, Kecamatan Kutorejo, Kabupaten Mojokerto",
    provinsi: "Jawa Timur",
    kota: "Mojokerto",
    landArea: 2310,
    buildingArea: 0,
    certificateType: "SHM",
    description:
    `- 2 menit dari Pasar Kebon
      -	5 menit dari SD Negeri Karangasem
      - 11 menit dari Rumah Sakit Sido Waras
      - 14 menit dari Stadion Gelora Gajah Mada
      - 14 menit dari Kolam Renang Vanda Tirta`,
    status: "Lelang Segera",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1OZ0Bad4i8DJOJ2wRZM1p4UwbxLOMEKG1"),
      getDriveImageUrl("https://drive.google.com/open?id=1zHVmcMXBrpplOm_wQBb6SL9Y0mFhmhIW"),
      getDriveImageUrl("https://drive.google.com/open?id=1WMX32BwtF_UfRcdEJtSZ4U9KORdr3lY0"),
      getDriveImageUrl("https://drive.google.com/open?id=1ijsICR1ZkVSsDPPCFJsQjZQZVQkPBUq0"),
      getDriveImageUrl("https://drive.google.com/open?id=16bn5-CZlUy5hYSUQyGM20tDqIZwOygNZ"),
      getDriveImageUrl("https://drive.google.com/open?id=1xuG-8SC-tg8buVGrZXaLLpG_yIpVuHtG"),
      getDriveImageUrl("https://drive.google.com/open?id=108cYE-_WCTco_lpqtpIU_h4xn1QIX88j"),
      getDriveImageUrl("https://drive.google.com/open?id=1Gr6YLDA3duCYTlhw0E8MZINAmBK7iWUe")
    ],
    endPrice: 360000000,
    tanggalLelang: "-",
    batasWaktuLelang: "-",
  },

      {
    id: "RLI_ELP_0062",
    title: "SEGERA LELANG TANAH KOSONG",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Tanah",
    location: "Desa Kepuhpandak, Kecamatan Kutorejo, Kabupaten Mojokerto",
    provinsi: "Jawa Timur",
    kota: "Mojokerto",
    landArea: 2515,
    buildingArea: 0,
    certificateType: "SHM",
    description:
    `- 1 menit dari Pasar Kebon
      -	5 menit dari SD Negeri Karangasem
      - 11 menit dari Rumah Sakit Sido Waras
      - 14 menit dari Stadion Gelora Gajah Mada
      - 14 menit dari Kolam Renang Vanda Tirta`,
    status: "Lelang Segera",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1eyeUURd7N67i3eFYC4vGsPvzDqOoBTmR"),
      getDriveImageUrl("https://drive.google.com/open?id=1pCKeI_UtO060t38yCwy_RrV6k-qtA6uc"),
      getDriveImageUrl("https://drive.google.com/open?id=1B_wXy3DFDycGlwtJ2sFFsp-K_IFA7Wnd")
    ],
    endPrice: 377280000,
    tanggalLelang: "-",
    batasWaktuLelang: "-",
  },

    {
    id: "RLI_ELP_0061",
    title: "SEGERA LELANG BENGKEL",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Gudang",
    location: "Jalan Kutorejo - Bangsal, Desa Kaligoro, Kec. Kutorejo, Kab. Mojokerto, Jawa Timur",
    provinsi: "Jawa Timur",
    kota: "Mojokerto",
    landArea: 1110,
    buildingArea: 125,
    certificateType: "SHM",
    description:
    `-  1 menit dari Pasar Kebon
      - 6 menit dari SD Negeri Karangasem
      - 9 menit dari Rumah Sakit Sido Waras
      - 12 menit dari Stadion Gelora Gajah Mada
      - 12 menit dari Kolam Renang Vanda Tirta`,
    status: "Lelang Segera",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1A3S4_bF_cmfAzMTy4fM-FfD5rriccqMY"),
      getDriveImageUrl("https://drive.google.com/open?id=1QW7oDM6jvmsUJqao2WWmedr12sVgjC0m"),
      getDriveImageUrl("https://drive.google.com/open?id=1FOgsC6G4pOH7AsND52KQs-tLSvF0d83D"),
      getDriveImageUrl("https://drive.google.com/open?id=1pkmMG4qTPr1-b5_XI3-33dhFPY-xmpsL"),
      getDriveImageUrl("https://drive.google.com/open?id=1MC7JdtdZy2OLi7vZI5tcB9SpwwxmApFu"),
      getDriveImageUrl("https://drive.google.com/open?id=1zU9likrUxCQeKasipEDLxZQx2ffESQ5r"),
      getDriveImageUrl("https://drive.google.com/open?id=1GANiHoA6s0AVCpXjiU5OqFWPM2YAHSP9")
    ],
    endPrice: 483600000,
    tanggalLelang: "-",
    batasWaktuLelang: "-",
  },
  {
    id: "RLI_ELP_0000",
    title: "AGUNAN LELANG TANAH PEKARANGAN",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Tanah",
    location: "Desa Sukodadi, Kecamatan Wagir, Kabupaten Malang",
    provinsi: "Jawa Timur",
    kota: "Malang",
    landArea: 1346,
    buildingArea: 0,
    certificateType: "SHM",
    description:
    `- 2 menit dari Kolam Renang Lembah Wagir
      - 15 menit dari Universitas PGRI Kanjuruhan
      - 20 menit dari Bonderland Waterpark
      - 25 menit dari Rumah Sakit Panti Nirmala
      - 30 menit dari Mall Sarinah Malang`,
    status: "Lelang Aktif",
    image: [
      getDriveImageUrl("https://drive.google.com/file/d/1AOed3A9fjfmN1KrWcNdUslz6Ob_YLpkF/view?usp=sharing"),
      getDriveImageUrl("https://drive.google.com/file/d/1QVI3RaLgW8nu3MCIDsmotyQY13dqEmRF/view?usp=sharing"),
      getDriveImageUrl("https://drive.google.com/file/d/10BBdVSewEDCxPHZqfQYF4aHlYhvqg7dW/view?usp=sharing"),
      getDriveImageUrl("https://drive.google.com/open?id=17RVM1f4l7p4-UUz4Nyh2pWQpA1v7R817/view?usp=sharing")
    ],
    endPrice: 995000000,
    tanggalLelang: "2026-02-24",
    batasWaktuLelang: "-",
    jamLelang: "10:30 WIB",
  },
  {
    id: "RLI_ELP_0001",
    title: "AGUNAN LELANG RUMAH 2 LANTAI", // CV. Tania
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Rumah",
    location: "Perumahan Puncak Buring Indah Blok B7 No. 06, Kelurahan Buring, Kecamatan Kedungkandang, Kota Malang",
    provinsi: "Jawa Timur",
    kota: "Malang",
    landArea: 202,
    buildingArea: 204,
    certificateType: "SHGB",
    description:
    `- 4 menit dari GOR Ken Arok
      - 5 menit dari Alun-Alun Kedungkandang
      - 11 menit dari Stadion Gelora Tlogowaru
      - 10 menit dari RSUD Kota Malang
      - 30 menit dari Mall Olympic Garden (MOG)`,
    status: "Lelang Aktif",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=18grkZC6d61ztj699nzYMjDh6r54tQAUS"),
      getDriveImageUrl("https://drive.google.com/open?id=1Lj19rpbqYwIUY-Rsjb-KDQqFrVowMeEn"),
      getDriveImageUrl("https://drive.google.com/open?id=1ArJpaS146I4q4rDf7dnegOx8ziwDzmJr"),
      getDriveImageUrl("https://drive.google.com/open?id=1HkH42v74D7c2mysvKOFkUqmSxtiqjN1u")
    ],
    endPrice: 764745000,
  tanggalLelang: "2026-12-03",
  batasWaktuLelang: "-",
  jamLelang: "11:45 WIB",
  },
  {
    id: "RLI_ELP_0002",
    title: "AGUNAN LELANG GUDANG",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Gudang",
    location: "Dusun Robyong RT. 005/ RW. 001, Desa Pakisjajar, Kec. Pakis, Kabupaten Malang ",
    provinsi: "Jawa Timur",
    kota: "Malang",
    landArea: 978,
    buildingArea: 42,
    certificateType: "SHM",
    description:
    `
    - 14 menit dari Wendit Recreational Park
    - 14 menit dari Pintu Tol Kota Malang
    - 17 menit dari RS. TNI AU Lanud Andulrachman Saleh
    - 19 menit dari Kampus Binus Malang
    - 19 Menit dari Bandara Abdul Rachman Saleh`,
    status: "Lelang Segera",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1soba2SUIajRhXWH6wsS0nsXm-deu83Gl"),
      getDriveImageUrl("https://drive.google.com/open?id=1R5s52yfdP1e5vpfdZz8WIjxVN7yvoLen"),
      getDriveImageUrl("https://drive.google.com/open?id=1NC4LbXRp2zGMiv2sb_gu-4sQmCYy4OVY"),
      getDriveImageUrl("https://drive.google.com/open?id=1Ut996Ab2DUnBVl63ySGp28OLg93r7CmH")
    ],
    endPrice: 730000000,
    tanggalLelang: "-",
    batasWaktuLelang: "-",
  },
  {
    id: "RLI_ELP_0003",
    title: "AGUNAN LELANG RUKO 2 LANTAI",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Ruko",
    location: "Jl. Gajayana, Kelurahan Ketawanggede, Kecamatan Lowokwaru, Kota Malang",
    provinsi: "Jawa Timur",
    kota: "Malang",
    landArea: 140,
    buildingArea: 276,
    certificateType: "SHM",
    description:
    `- 10 Menit dari Malang Town Square
      - 10 menit dari Universitas Negeri Malang
      - 20 menit dari RSUD Dr. Saiful Anwar
      - 20 menit dari Alun-Alun Malang
      - 30 menit dari Hawai Waterpark`,
    status: "Lelang Aktif",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1gz2DuYu8vOVvALumPJmseRfOs04WPWf1"),
      getDriveImageUrl("https://drive.google.com/open?id=1iAglJSkpx6Y-BW723tOHPWkWfcl-9feU"),
      getDriveImageUrl("https://drive.google.com/open?id=1rnGTuAXB_ouDZMGKo0i5-5C60C8W1a1T"),
      getDriveImageUrl("https://drive.google.com/open?id=1nFPE1rB-Eujf-po34-gMNB3Z_UJarOpk")
    ],
    endPrice: 1532000000,
    tanggalLelang: "2026-01-21",
    batasWaktuLelang: "-",
    jamLelang: "11:00 WIB",
  },
  {
    id: "RLI_ELP_0005", // CV Tania
    title: "AGUNAN LELANG RUMAH 2 LANTAI",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Rumah",
    location: "Perumahan Puncak Buring Indah Blok B7 No. 18, Kelurahan Buring, Kecamatan Kedungkandang, Kota Malang",
    provinsi: "Jawa Timur",
    kota: "Malang",
    landArea: 200,
    buildingArea: 255,
    certificateType: "SHGB",
    description:
    `- 4 menit dari GOR Ken Arok
      - 5 menit dari Alun-Alun Kedungkandang
      - 11 menit dari Stadion Gelora Tlogowaru
      - 10 menit dari RSUD Kota Malang
      - 30 menit dari Mall Olympic Garden (MOG)`,
    status: "Lelang Aktif",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1ZlRPsTvepRGvn3BfCcHGQVIDXslT30Nh"),
      getDriveImageUrl("https://drive.google.com/open?id=1okomRFfRM4rJkfy8B4Ewcau6hG8-dkqU"),
      getDriveImageUrl("https://drive.google.com/open?id=1PKVPY9FjBhGyQZE53c9W2RQLx1I2qD6t")
    ],
    endPrice: 765000000,
  tanggalLelang: "2026-08-19",
  batasWaktuLelang: "-",
  jamLelang: "10:30 WIB",
  },
  
  {
    id: "RLI_ELP_0006", // <-- Haris Al Hisyam
    title: "AGUNAN LELANG RUMAH TINGGAL",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Rumah",
    location: "Perumahan Mutiara Kampus Blok A-11, Desa Tegalgondo, Kec. Karangploso, Kab. Malang",
    provinsi: "Jawa Timur",
    kota: "Malang",
    landArea: 150,
    buildingArea: 93,
    certificateType: "SHGB",
    description:
    `- 5 menit dari Universitas Muhammadiyah Malang III
      - 16 menit dari Jatim Park III
      - 17 menit dari Mall Dinoyo City
      - 17 menit dari Malang Skyland
      - 20 menit dari Pintu Tol Singosari`,
    status: "Lelang Aktif",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=18sA0rzUsUBVeKhLgLzJxteGlUACiBC70"),
      getDriveImageUrl("https://drive.google.com/open?id=14b5WfCRkio_o7s9SL4L5T0GIHHxIawPs"),
      getDriveImageUrl("https://drive.google.com/open?id=1I8CqC8y3nBFJexDH0AXo9hnHEIp0ClLg")
    ],
    endPrice: 1980000000,
    tanggalLelang: "2026-04-14",
    batasWaktuLelang: "-",
    jamLelang: "11:00 WIB",
  },
  {
    id: "RLI_ELP_0007", // <-- Haris Al Hisyam
    title: "AGUNAN LELANG GUDANG DAN PABRIK",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Tanah",
    location: "Jalan Raya Asrikaton Gang Anggrek 2 RT 10 RW 03, Desa Asrikaton, Kec. Pakis, Kab. Malang",
    provinsi: "Jawa Timur",
    kota: "Malang",
    landArea: 2098,
    buildingArea: 714,
    certificateType: "SHM",
    description:
    `- 8 menit dari Pintu Tol Kota Malang
      - 10 menit dari Bandara Abdul Rachman Saleh
      - 14 menit dari Universitas Negeri Malang
      - 15 menit dari Terminal Arjosari Malang
      - 20 menit dari Rumah Sakit Lavalette`,
    status: "Lelang Aktif",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1EmLGbxODWt1228-tGnGJmRfe3qXSP_g7"),
      getDriveImageUrl("https://drive.google.com/open?id=1IEsHpYPVqLMd365TKoaKzH8JUGtha07v"),
      getDriveImageUrl("https://drive.google.com/open?id=1YRU5MeaZcJcKe_hXZ0wfaD3eTkPoNahB"),
      getDriveImageUrl("https://drive.google.com/open?id=1u_vEuWbtQUbHib0hEfJ6p7no0URmMh54")
    ],
    endPrice: 3000000000,
    tanggalLelang: "2026-04-14",
    batasWaktuLelang: "-",
    jamLelang: "11:00 WIB",
  },
  {
    id: "RLI_ELP_0008", // <-- Haris Al Hisyam
    title: "AGUNAN LELANG RUMAH KOS",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Rumah",
    location: "Perumahan Mutiara Kampus Blok A-15 - A-16, Desa Tegalgondo, Kec. Karangploso, Kab. Malang",
    provinsi: "Jawa Timur",
    kota: "Malang",
    landArea: 103,
    buildingArea: 162,
    certificateType: "SHGB",
    description:
    `- 5 menit dari Universitas Muhammadiyah Malang III
      - 10 menit dari Malang Dinoyo City
      - 10 menit dari Taman Rekreasi Sengkaling
      - 10 menit dari Rumah Sakit UMM
      - 30 menit dari Gerbang tol Singosari`,
    status: "Lelang Aktif",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1MXHxN73N9dk8yrzXuPdao9jNRvS3EBzB"),
      getDriveImageUrl("https://drive.google.com/open?id=1NI1RzCDilSyObDclwv-z8cRijisAgG9g"),
      getDriveImageUrl("https://drive.google.com/open?id=1HKlWKZ8Eq9qDhoxBJYRNc-L1kSFfiFfe")
    ],
    endPrice: 900900000,
    tanggalLelang: "2026-12-15",
    batasWaktuLelang: "-",
    jamLelang: "10:45 WIB",
  },
  {
    id: "RLI_ELP_0009",
    title: "SEGERA LELANG TANAH",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Tanah",
    location: " Perumahan Mutiara Kampus Blok B-11,  Desa Tegalgondo, Kec. Karangploso, Kab. Malang",
    provinsi: "Jawa Tengah",
    kota: "Pati",
    landArea: 1007,
    buildingArea: 0,
    certificateType: "SHGB",
    description:
    `- 5 menit dari Universitas Muhammadiyah Malang III
      - 10 menit dari Malang Dinoyo City
      - 10 menit dari Taman Rekreasi Sengkaling
      - 10 menit dari Rumah Sakit UMM
      - 30 menit dari Gerbang tol Singosari`,
    status: "Lelang Segera",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1rXNqLRUBYV_g2TEz4eJWqi814kUEfQlB"),
      getDriveImageUrl("https://drive.google.com/open?id=1r4rfXomcp7CoAlG0jv-9MV0tsvzd4WOw"),
      getDriveImageUrl("https://drive.google.com/open?id=1we9gxGCu0MEWAt9UJ61xOiURiHXkcfMi")
    ],
    endPrice: 413100000,
    tanggalLelang: "-",
    batasWaktuLelang: "-",
  },
  {
    id: "RLI_ELP_0010", // <-- PT. Dinamika Qualita
    title: "AGUNAN LELANG RUMAH TINGGAL",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Rumah",
    location: "Jl. Komplek RSPP, Jalan Intan Kavling No. 8 Kel. Cilandak Barat Kec. Cilandak, Jakarta Selatan, DKI Jakarta",
    provinsi: "DKI Jakarta",
    kota: "Jakarta Selatan",
    landArea: 871,
    buildingArea: 608,
    certificateType: "SHM",
    description:
    `- 10 Menit ke RS Fatmawati
      - 10 Menit ke MRT Fatmawati
      - 10 Menit ke Cilandak Town Square
      - 15 Menit ke Halte Fatmawati
      - 20 Menit ke Urban Forest Cipete`,
    status: "Lelang Aktif",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1IRn_v1LvIj6x0cKYXQycBBUN7HzeVfCa"),
      getDriveImageUrl("https://drive.google.com/open?id=1zXgfS549ahPkfq6quba-McNtOdQSjJZY"),
      getDriveImageUrl("https://drive.google.com/open?id=1YlgldiulKBSjbTWYLg6O4bVs1UTjz8q7"),
      getDriveImageUrl("https://drive.google.com/open?id=1q68qVfrdhw9tOPDy_Mc3_dmrwEAQgfoj")
    ],
    endPrice: 8760000000,
     tanggalLelang: "2026-12-15",
    batasWaktuLelang: "-",
    jamLelang: "14:15 WIB",
  },
  {
    id: "RLI_ELP_0011",
    title: "AGUNAN LELANG TANAH",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Tanah",
    location: "Desa Bogotanjung, Kec. Gabus, Kab. Pati, Prov. Jawa Tengah",
    provinsi: "Jawa Tengah",
    kota: "Pati",
    landArea: 1007,
    buildingArea: 0,
    certificateType: "SHM",
    description:
    `  
      - 6 menit dari SMK Taruna Bangsa Pati
      - 11 menit dari Kolam Renang Selulop
      - 15 menit dari Alun-alun Kayen
      - 16 menit dari Luwes Pati Mall
      - 21 menit dari Rumah Sakit Keluarga Sehat
    `,
    status: "Lelang Aktif",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1UaF56w87cVfpvWCysCKefXCPC2TT6O7q"),
      getDriveImageUrl("https://drive.google.com/open?id=1pOQh184CdbfziqRrXrdWgmX3b7fc6W3y"),
      getDriveImageUrl("https://drive.google.com/open?id=1bVWmRKpIdGOm9gD09N7-_gnJqaAjHR_H")
    ],
    endPrice: 340000000,
    tanggalLelang: "2026-02-11",
    batasWaktuLelang: "-",
    jamLelang: "11:00 WIB",
  },
  {
    id: "RLI_ELP_0012", // Diah Bagus Ariotejo Kav.21
    title: "AGUNAN LELANG RUMAH TINGGAL",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Rumah",
    location: "Perumahan Green Living Jalan Satsui Tubun Kav. 21 Kel. Gadang, Kec, Sukun, Kota Malang, Provinsi Jawa Timur",
    provinsi: "Jawa Timur",
    kota: "Malang",
    landArea: 119,
    buildingArea: 90,
    certificateType: "SHM",
    description:
    `- 1 menit dari RSU Melati Satsuitubun
      - 5 menit dari Universitas PGRI Kanjuruhan
      - 12 menit dari Alun-Alun Malang
      - 16 menit dari Stasiun Malang
      - 16 menit dari Mall Olympic Garden (MOG)`,
    status: "Lelang Aktif",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1EHJLs_ItHNpw3QFQJHmf3h8s2Ik-a7kU"),
      getDriveImageUrl("https://drive.google.com/open?id=1cNW2kjVK2xc4Et3Y4dgvJZtJ_M9WjtUB"),
      getDriveImageUrl("https://drive.google.com/open?id=1HfAD51PiTAN34N8CCCiOZU0nyNt9P3fP"),
    ],
    endPrice: 553300000,
    tanggalLelang: "2026-11-30",
    batasWaktuLelang: "-",
    jamLelang: "10:40 WIB",
  },
  {
    id: "RLI_ELP_0014", // Diah Bagus Ariotejo Blok C1
    title: "AGUNAN LELANG RUMAH TINGGAL",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Rumah",
    location: "Perumahan Green Living Blok C No. 1, Jalan Satsui Tubun, Kel. Gadang, Kec. Sukun, Kota Malang",
    provinsi: "Jawa Timur",
    kota: "Malang",
    landArea: 165,
    buildingArea: 170,
    certificateType: "SHM",
    description:
    `- 1 menit dari RSU Melati Satsuitubun
      - 6 menit dari Universitas PGRI Kanjuruhan
      - 13 menit dari Alun-Alun Malang
      - 16 menit dari Stasiun Malang
      - 17 menit dari Mall Olympic Garden (MOG)`,
    status: "Lelang Aktif",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1PGpVzmGICVPD87uLvq0kHA66pMnJhFJD"),
      getDriveImageUrl("https://drive.google.com/open?id=1Vg8yqFKfZNYglcnxlQLyiFVJm3lwm57u"),
      getDriveImageUrl("https://drive.google.com/open?id=1x36j5cQ-qtVElwIQz-aommqdSXzlv7bq")
    ],
    endPrice: 915000000,
    tanggalLelang: "2026-10-08",
    batasWaktuLelang: "-",
    jamLelang: "11:40 WIB",
  },
  {
    id: "RLI_ELP_0015",
    title: "AGUNAN LELANG HOTEL", // <-- Elis Matdianingsih
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Villa",
    location: "Perumahan Pondok Asri Kencana Blok B14 dan B16, Jalan Paralayang RT. 35 RW. 7, Desa Pandesari, Kec. Pujon, Kab. Malang, Jawa Timur",
    provinsi: "Jawa Timur",
    kota: "Malang",
    landArea: 246,
    buildingArea: 935,
    certificateType: "SHM",
    description:
    `- 1 menit dari Wisata Goa Pinus
      - 4 menit dari Wisata Paralayang
      - 5 menit dari Florawisata Santerra De Laponte
      - 14 menit dari Air Terjun Coban Rondo
      - 19 menit dari Alun-Alun Batu`,
    status: "Lelang Aktif",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1NoNeGjlU1-n4nAdgU-X6lI_9qREpAmQ_"),
      getDriveImageUrl("https://drive.google.com/open?id=1z_TLz2b3ejYrDiFbpkBxw8B1-GglGUco"),
      getDriveImageUrl("https://drive.google.com/open?id=1fo7C4749rdgOmPXZivNV9zFetqyg3yNw"),
      getDriveImageUrl("https://drive.google.com/open?id=169KbfcxvJ3UijFNK8fXoIOiwMScJxDP1"),
      getDriveImageUrl("https://drive.google.com/open?id=1K4KgG_xIkFajs5YF-kVw0lbfoUhWaaQb"),
      getDriveImageUrl("https://drive.google.com/open?id=1MxZcIrIeriRG-zSLyHRCHnAgfXvPZqHm"),
      getDriveImageUrl("https://drive.google.com/open?id=1NqLFY4C2RaBShqntsyQUql8dM1fmGS9y"),
      getDriveImageUrl("https://drive.google.com/open?id=10zuukwRJiuqJJls4ItZ_iC4lKsWnCp-3"),
      getDriveImageUrl("https://drive.google.com/open?id=14-lVICsuufyXAXGVLnscB2L4OnLxQV3Q"),
      getDriveImageUrl("https://drive.google.com/open?id=1hWOFOsuCXCuatZ8eCrRM1qtA-4Q68klw")
    ],
    endPrice: 3250000000,
  tanggalLelang: "2026-07-15",
  batasWaktuLelang: "-",
  jamLelang: "11:30 WIB",
  },
  {
    id: "RLI_ELP_0016", // Elis Tanah Kosong
    title: "AGUNAN LELANG TANAH KOSONG",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Tanah",
    location: "Jl. Setapak Desa Tlekung, Kec. Junrejo, Kota Batu",
    provinsi: "Jawa Timur",
    kota: "Batu",
    landArea: 1565,
    buildingArea: 0,
    certificateType: "SHM",
    description:
    `- 6 menit dari Universitas Maulana Malik Ibrahim
      - 10 menit dari Batu Night Spectacular (BNS)
      - 10 menit dari Rumah Sakit Baptis Batu
      - 13 menit dari Jatim Park 3
      - 15 menit dari Batu Secret Zoo`,
    status: "Lelang Aktif",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1newpHYXbOT7UWlSaRNV7TZuqDPusoO4d"),
      getDriveImageUrl("https://drive.google.com/open?id=1nGcaUd6uYxPlAG5FZWiZnD2bGTL3ZGbi"),
      getDriveImageUrl("https://drive.google.com/open?id=1PqJOypVTj5sPmJs-dksbFKWf1aAGQSrq"),
      getDriveImageUrl("https://drive.google.com/open?id=1Kei9XFkJi4cbW6t7o28xWx7hAvsdPWjX")
    ],
    endPrice: 635000000,
  tanggalLelang: "2026-07-15",
  batasWaktuLelang: "-",
  jamLelang: "11:30 WIB",
  },
  {
    id: "RLI_ELP_0017", // <-- Heri Kuswoyo
    title: "AGUNAN LELANG RUMAH TINGGAL",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Rumah",
    location: "Perumahan Wisma Mas Blok B-1 No. 29, Kel. Cinangka, Kec. Sawangan, Kota Depok",
    provinsi: "Jawa Barat",
    kota: "Depok",
    landArea: 72,
    buildingArea: 40,
    certificateType: "SHM",
    description:
    `- 18 menit dari UPN "Veteran" Jakarta Limo
      - 18 menit dari The Park Sawangan
      - 21 menit dari Klinik Pertamina IHC Cinere
      - 22 menit dari Gerbang Tol Pamulang
      - 23 menit dari Taman Warga Bukit Cinere Indah`,
    status: "Lelang Aktif",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1DQcB0bGrC3B1-NfyAJEjeNICclUtiZ_F"),
      getDriveImageUrl("https://drive.google.com/open?id=1I_f_AwY7atgputuU_ZfPct_9E7yFcXQB"),
      getDriveImageUrl("https://drive.google.com/open?id=1flPH5L7cM83CUsebJ-9HSeObbQmEAicc"),
      getDriveImageUrl("https://drive.google.com/open?id=1l0XqrUBy1HSAN-hccZiggkMqoU0xlqSD")
    ],
    endPrice: 234600000,
    tanggalLelang: "2026-03-25",
    batasWaktuLelang: "-",
    jamLelang: "09:30 WIB",
  },
  {
    id: "RLI_ELP_0018",
    title: "AGUNAN LELANG RUMAH TINGGAL",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Rumah",
    location: "Kampung Mekarjati RT.031 RW.007 Kel. Pusakajaya, Kec. Pusakajaya, Kab. Subang, Jawa Barat",
    provinsi: "Jawa Barat",
    kota: "Subang",
    landArea: 642,
    buildingArea: 123,
    certificateType: "SHM",
    description:
    `- 2 menit dari Alun-Alun Pusakanagara
      - 3 menit dari Puskesmas Pusakanagara
      - 5 menit dari Gerbang Tol Patimban
      - 7 menit dari SMA Negeri 1 Pusakanagara
      - 15 menit dari Kolam Renang Bintang Fantasi`,
    status: "Lelang Aktif",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1Q0AUy3Een_XBZICMCP1PZFEwhqP5c9nl"),
      getDriveImageUrl("https://drive.google.com/open?id=1-WVgmH7oRTtJswsyETapOqDpstjJotSB"),
      getDriveImageUrl("https://drive.google.com/open?id=1usZo0LPBN88bzAVGZjVkUwnfBLedNvNv")
    ],
    endPrice: 340000000,
    tanggalLelang: "2026-01-20",
    batasWaktuLelang: "-",
    jamLelang: "10:35 WIB",
  },
  {
    id: "RLI_ELP_0019", // <-- Nur Khamidah
    title: "AGUNAN LELANG RUMAH TINGGAL",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Rumah",
    location: "Jl. Danau Tempe I F3-A10 RT 05 RW 12 Kel. Sawojajar, Kec. Kedungkandang, Malang",
    provinsi: "Jawa Timur",
    kota: "Malang",
    landArea: 120,
    buildingArea: 96,
    certificateType: "SHM",
    description:
    `- 7 menit dari SMKN 6 Malang
      - 12 menit dari Rumah Sakit Lavalette
      - 16 menit dari Mall Olympic Garden (MOG)
      - 16 menit dari Alun-Alun Malang
      - 18 menit dari Gerbang Tol Kota Malang`,
    status: "Lelang Aktif",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1aXJy3uAXfqqpxaz7nL3rPX_4bGtfoWQu"),
      getDriveImageUrl("https://drive.google.com/open?id=19SAp1CpCdiewqs0TCfqw54EAlJ_KTrpa"),
      getDriveImageUrl("https://drive.google.com/open?id=1mACy1IBPR9K2xMbBdbjasEPbGArltEIx")
    ],
    endPrice: 744000000,
    tanggalLelang: "2026-04-28",
    batasWaktuLelang: "-",
    jamLelang: "11:30 WIB",
  },
  {
    id: "RLI_ELP_0020",
    title: "AGUNAN LELANG RUMAH TINGGAL",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Rumah",
    location: "Gang Amin No. 55 RT.001 RW 002 Kel. Petukangan Utara, Kec. Pesanggrahan, Kota Jakarta Selatan, DKI Jakarta",
    provinsi: "DKI Jakarta",
    kota: "Jakarta Selatan",
    landArea: 80,
    buildingArea: 69,
    certificateType: "SHM",
    description:
    `- 2 menit dari Univeritas Budi Luhur
      - 5 menit dari Halte Transjakarta Petukangan D'Masiv
      - 6 menit dari RS Murni Teguh Ciledug
      - 15 menit dari ITC Cipulir Mas
      - 20 menit dari Hutan Kota Srengseng`,
    status: "Lelang Aktif",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=13SWot-f3DGpcCCBXVoIagx8jLoBYW_e4"),
      getDriveImageUrl("https://drive.google.com/open?id=1ddur4AfOoR7GWve-PHigcx43U2K-nqXi"),
      getDriveImageUrl("https://drive.google.com/open?id=1GhhemlLQiTgJlUFoJpBlKCj6bo6qk9wH")
    ],
    endPrice: 330000000,
    tanggalLelang: "2026-02-03",
    batasWaktuLelang: "-",
    jamLelang: "10:30 WIB",
  },
  {
    id: "RLI_ELP_0021", // Umu faridah
    title: "SEGERA LELANG RUKO",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Ruko",
    location: "Jl. Krajan RT.008 RW.006 Kel. Bunutwetan, Kec. Pakis, Kab. Malang, Jawa Timur",
    provinsi: "Jawa Timur",
    kota: "Malang",
    landArea: 94,
    buildingArea: 91,
    certificateType: "SHM",
    description:
    `- 2 menit dari Pintu Tol Pakis
      - 6 menit dari Rumah Sakit Enggal Dangan
      - 11 menit dari Bandara Abdul Rachman Saleh
      - 11 menit dari Universitas Negeri Malang, Kampus II
      - 28 menit dari Alun-Alun Malang`,
    status: "Lelang Aktif",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1ufRe3LUL6kLNh4bQv0hTF-9oc6rnNkPS"),
      getDriveImageUrl("https://drive.google.com/open?id=1M_yVZF8nZsfrcdwGtxrqBIMJngZ9QsMw"),
      getDriveImageUrl("https://drive.google.com/open?id=1ysZUZG6fERFEvT1WZ1HSicdW1jR78L-r"),
      getDriveImageUrl("https://drive.google.com/open?id=1kmC9f6rj5iqUSW7cgW5RYsvwu4eyh3Jc")
    ],
    endPrice: 632000000,
    tanggalLelang: "2026-05-21",
    batasWaktuLelang: "-",
    jamLelang: "10:00 WIB",
  },
  {
    id: "RLI_ELP_0022",
    title: "SEGERA LELANG RUMAH TINGGAL 2 LANTAI",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Rumah",
    location: "Jl. Bandara Iswahyudi II Blok BF No. 7 Perumahan Buring Satelit RT 011 RW 008 Kel. Cemorokandang, Kec. Kedungkandang, Malang",
    provinsi: "Jawa Timur",
    kota: "Malang",
    landArea: 60,
    buildingArea: 90,
    certificateType: "SHM",
    description:
    `- 1 menit dari SMK Negeri 9 Malang - Kampus 2
      - 17 menit dari Puskesmas Gribig
      - 22 menit dari Gerbang Tol Kota Malang
      - 25 menit dari Binus Malang
      - 26 menit dari Alun-Alun Malang`,
    status: "Lelang Segera",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1gG1EPmvR2CaSCs5ERXAKwYJNvFzdDtfq"),
      getDriveImageUrl("https://drive.google.com/open?id=1hPPwksqqhebrH6RzTwPPgtA_BQfNmSG-"),
      getDriveImageUrl("https://drive.google.com/open?id=1rCS-18_pqwKpWRvFIFN_G9tQN2Fi88Em")
    ],
    endPrice: 454000000,
    tanggalLelang: "-",
    batasWaktuLelang: "-",
  },
  {
    id: "RLI_ELP_0023",
    title: "SEGERA LELANG TANAH KOSONG",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Tanah",
    location: "Desa Kemiren, Kec. Srumbung, Kab. Magelang, Jawa Tengah",
    provinsi: "Jawa Tengah",
    kota: "Magelang",
    landArea: 10301,
    buildingArea: 0,
    certificateType: "SHM",
    description:
    `- 9 menit dari SD Negeri Kaliurang 2
      - 10 menit dari Pasar Mbulu
      - 12 menit dari Taman Sabo Dam Nglumut
      - 20 menit dari Puskesmas Srumbung
      - 27 menit dari Jalan Raya Magelang-Yogya`,
    status: "Lelang Segera",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1Ht7AooYIBMABGE2upjqL3dR7t3EKFG1-"),
      getDriveImageUrl("https://drive.google.com/open?id=13VAEUmd0XgGA1Fxuom8a-91dOCksFswF"),
      getDriveImageUrl("https://drive.google.com/open?id=1P1KCgef4513_djiYxUY3zvnqowiYG5Ie")
    ],
    endPrice: 618060000,
    tanggalLelang: "-",
    batasWaktuLelang: "-",
  },
  {
    id: "RLI_ELP_0024",
    title: "SEGERA LELANG GUDANG",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Gudang",
    location: "Desa Kemiren, Kec. Srumbung, Kab. Magelang, Jawa Tengah",
    provinsi: "Jawa Tengah",
    kota: "Magelang",
    landArea: 15680,
    buildingArea: 159,
    certificateType: "SHM",
    description:
    `- 9 menit dari SD Negeri Kaliurang 2
      - 10 menit dari Pasar Mbulu
      - 12 menit dari Taman Sabo Dam Nglumut
      - 20 menit dari Puskesmas Srumbung
      - 27 menit dari Jalan Raya Magelang-Yogya`,
    status: "Lelang Segera",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1X-7jOXaa-g5dwrGkhswivktFhlAF596G"),
      getDriveImageUrl("https://drive.google.com/open?id=1DX9_OoyNUchu8SbY0qLI5EiVtKpQQ_pb"),
      getDriveImageUrl("https://drive.google.com/open?id=1_e_zxTtHTVtVoJTlLsOo6IsAxz7CuTmG"),
      getDriveImageUrl("https://drive.google.com/open?id=1FX1-qMs5iOvP0Xa2jRmCMAUWVLqalWoT")
    ],
    endPrice: 1038244000,
    tanggalLelang: "-",
    batasWaktuLelang: "-",
  },
  {
    id: "RLI_ELP_0025",
    title: "SEGERA LELANG TANAH KOSONG",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Tanah",
    location: "Desa Sudimoro, Kec. Srumbung Kab. Magelang, Jawa Tengah",
    provinsi: "Jawa Tengah",
    kota: "Magelang",
    landArea: 868,
    buildingArea: 0,
    certificateType: "SHM",
    description:
    `- 10 menit dari Taman Sabo Dam Nglumut
      - 11 menit dari Puskesmas Salam Magelang
      - 11 menit dari Jalan Raya Magelang-Yogya
      - 14 menit dari Pasar Tempel Sleman
      - 14 menit dari SMKN 1 Tempel`,
    status: "Lelang Segera",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1emxleX7PBYwfNco-Ia3SwfWyAe0-crAX"),
      getDriveImageUrl("https://drive.google.com/open?id=1Gi-43PTqQVpE8UvJAIbq24QLwYgUeKIu"),
      getDriveImageUrl("https://drive.google.com/open?id=1CySdE_r8MkuKVvSwB1S9pHBlIEA9edg_")
    ],
    endPrice: 112840000,
    tanggalLelang: "-",
    batasWaktuLelang: "-",
  },
  {
    id: "RLI_ELP_0026",
    title: "SEGERA LELANG KANDANG AYAM",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Gudang",
    location: "Desa Sudimoro, Kec. Srumbung Kab. Magelang, Jawa Tengah",
    provinsi: "Jawa Tengah",
    kota: "Magelang",
    landArea: 2904,
    buildingArea: 1890,
    certificateType: "SHM",
    description:
    `- 11 menit dari Taman Sabo Dam Nglumut
      - 13 menit dari Puskesmas Salam Magelang
      - 13 menit dari Jalan Raya Magelang-Yogya
      - 15 menit dari Pasar Tempel Sleman
      - 16 menit dari SMKN 1 Tempel`,
    status: "Lelang Segera",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1_mfqTEkVvIPJy9u8vyqCRXSJ76uhySdc"),
      getDriveImageUrl("https://drive.google.com/open?id=1pSiViRT_wmECcZzQQvmToD89MfU31DCt"),
      getDriveImageUrl("https://drive.google.com/open?id=1osCM5ZRvTbV8ArnzVsq5AOqdk_fvNX-8"),
      getDriveImageUrl("https://drive.google.com/open?id=1tZSv7tH5kaqpP9LkUVlD_-cZ4HLyRDRg")
    ],
    endPrice: 675960000,
    tanggalLelang: "-",
    batasWaktuLelang: "-",
  },
  {
    id: "RLI_ELP_0027",
    title: "SEGERA LELANG TANAH KOSONG",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Tanah",
    location: "Desa Sudimoro, Kec. Srumbung Kab. Magelang, Jawa Tengah",
    provinsi: "Jawa Tengah",
    kota: "Magelang",
    landArea: 2630,
    buildingArea: 0,
    certificateType: "SHM",
    description:
    `- 10 menit dari Taman Sabo Dam Nglumut
      - 12 menit dari Puskesmas Salam Magelang
      - 14 menit dari Jalan Raya Magelang-Yogya
      - 15 menit dari Pasar Tempel Sleman
      - 15 menit dari SMKN 1 Tempel`,
    status: "Lelang Segera",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1xHUAaMIiQRmtM3OZuICLSUwY6b6vPaTj"),
      getDriveImageUrl("https://drive.google.com/open?id=1TdGcOMXdgOhnOcA7q68j2a7EIfVI_xj8"),
      getDriveImageUrl("https://drive.google.com/open?id=1CGr_n8-CAWezsSY9fjIS4IOGrSX3J5Uv")
    ],
    endPrice: 631200000,
    tanggalLelang: "-",
    batasWaktuLelang: "-",
  },
  {
    id: "RLI_ELP_0028",
    title: "SEGERA LELANG RUMAH TINGGAL, KANTOR DAN GARASI",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Rumah",
    location: "Desa Sudimoro, Kec. Srumbung Kab. Magelang, Jawa Tengah",
    provinsi: "Jawa Tengah",
    kota: "Magelang",
    landArea: 2120,
    buildingArea: 1372,
    certificateType: "SHM",
    description:
    `- 9 menit dari Puskesmas Salam Magelang
      - 10 menit dari Taman Sabo Dam Nglumut
      - 10 menit dari Jalan Raya Magelang-Yogya
      - 12 menit dari Pasar Tempel Sleman
      - 14 menit dari SMKN 1 Tempel`,
    status: "Lelang Segera",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1HJ7IEsGFOF3Nf8n7vgDsB8dmrXhkK4Fo"),
      getDriveImageUrl("https://drive.google.com/open?id=1WH3WdetgXjaYocOv9C_erLEwAsbPzqNs"),
      getDriveImageUrl("https://drive.google.com/open?id=1ApQC9_uC4SK0_6MwwHfgyteVRvhSDOxI"),
      getDriveImageUrl("https://drive.google.com/open?id=1-TCvgWXDyF91Nav1JgT_oxsRokrtMDTG"),
      getDriveImageUrl("https://drive.google.com/open?id=138nXkgPjAy-kuOMa370YKrtX6csgQ52U"),
      getDriveImageUrl("https://drive.google.com/open?id=1JtDAyoe6wMij2hq6w1oZQ9nhyv7N5tQr"),
      getDriveImageUrl("https://drive.google.com/open?id=1qk7WWztPQ-ZdK6XuA4hszKF5hNR3OAEk"),
      getDriveImageUrl("https://drive.google.com/open?id=1mjoPUAip2UOTMSXoQjHyX8NVKhxz0vlC"),
      getDriveImageUrl("https://drive.google.com/open?id=1GkYER7wRWbzFrslx5djBph6T5tutfmy1"),
      getDriveImageUrl("https://drive.google.com/open?id=1hSifpvk_DmJu2-MAC49Ap8Wo4nlXwjT-")
    ],
    endPrice: 1971151000,
    tanggalLelang: "-",
    batasWaktuLelang: "-",
  },
  {
    id: "RLI_ELP_0029",
    title: "SEGERA LELANG KANDANG AYAM",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Gudang",
    location: "Desa Sudimoro, Kec. Srumbung Kab. Magelang, Jawa Tengah",
    provinsi: "Jawa Tengah",
    kota: "Magelang",
    landArea: 5550,
    buildingArea: 2850,
    certificateType: "SHM",
    description:
    `- 9 menit dari Taman Sabo Dam Nglumut
      - 12 menit dari Puskesmas Salam Magelang
      - 12 menit dari Jalan Raya Magelang-Yogya
      - 14 menit dari Pasar Tempel Sleman
      - 15 menit dari SMKN 1 Tempel`,
    status: "Lelang Segera",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1r6cQQ_HbqxgxXSOlYleaKl4rkLJvgeSU"),
      getDriveImageUrl("https://drive.google.com/open?id=1rZWkpIECvILNvgApKIswdgA0I5u4o48L"),
      getDriveImageUrl("https://drive.google.com/open?id=1Xb1SJ2q-7bGjoL8l3hKRL8MMGvFmZQht")
    ],
    endPrice: 1372650000,
    tanggalLelang: "-",
    batasWaktuLelang: "-",
  },
  {
    id: "RLI_ELP_0030",
    title: "SEGERA LELANG TANAH KOSONG",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Tanah",
    location: "Desa Sudimoro, Kec. Srumbung Kab. Magelang, Jawa Tengah",
    provinsi: "Jawa Tengah",
    kota: "Magelang",
    landArea: 2105,
    buildingArea: 0,
    certificateType: "SHM",
    description:
    `- 12 menit dari Jl. Magelang-Yogyakarta
      - 15 menit dari Pasar Tempel
      - 16 menit dari SMKN 1 Tempel
      - 20 menit ke RSUD Sleman, Yogyakarta
      - 24 menit ke Terminal Drs. Prajitno Muntilan`,
    status: "Lelang Segera",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1qaiCbCwOY4IDg5JgLg0a6KpGKfJ_aGKZ"),
      getDriveImageUrl("https://drive.google.com/open?id=1LvcQ86CVx6K3ISZPg_f0hF7DnEScWHj1"),
      getDriveImageUrl("https://drive.google.com/open?id=1VpmYo6yeTJ24PklZolHm2nIHka5P42cy"),
      getDriveImageUrl("https://drive.google.com/open?id=176aatkKGfHWlLO8-jrippuUc-RSVqKuL"),
      getDriveImageUrl("https://drive.google.com/open?id=1GMpQWM0Tot7hELgSruxZhBS_KB88fWKT"),
      getDriveImageUrl("https://drive.google.com/open?id=131ZW4wiNq6lEz9jiiuoRn0QClqXO81to")
    ],
    endPrice: 294700000,
    tanggalLelang: "-",
    batasWaktuLelang: "-",
  },
  {
    id: "RLI_ELP_0031",
    title: "SEGERA LELANG KANDANG AYAM",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Gudang",
    location: "Desa Jerukagung, Kec. Srumbung, Kab. Magelang, Jawa Tengah",
    provinsi: "Jawa Tengah",
    kota: "Magelang",
    landArea: 4300,
    buildingArea: 25,
    certificateType: "SHM",
    description:
    `- 7 menit dari Puskesmas Srumbung
      - 9 menit dari Jalan Raya Magelang-Yogya
      - 10 menit dari Embung Mranggen
      - 14 menit dari SD Islam Muhammadiyah
      - 15 menit dari Grojogan Watu Purbo`,
    status: "Lelang Segera",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1tMlgASCcLuKqLBULMP4ar7-wt5yo064J"),
      getDriveImageUrl("https://drive.google.com/open?id=1aiOxL7o-zyPyoTcJFud6ncFj-PFuZW__"),
      getDriveImageUrl("https://drive.google.com/open?id=1N8e_tf6CAPM0K5EQtogT0DWuTXPSNyIC"),
      getDriveImageUrl("https://drive.google.com/open?id=1wrKJVJAHmVu6VNDaDOe4Wca0pVRag_hr"),
    ],
    endPrice: 1132937000,
    tanggalLelang: "-",
    batasWaktuLelang: "-",
  },
  {
    id: "RLI_ELP_0032",
    title: "SEGERA LELANG KANDANG AYAM DAN GUDANG",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Gudang",
    location: "Desa Jerukagung, Kec. Srumbung, Kab. Magelang, Jawa Tengah",
    provinsi: "Jawa Tengah",
    kota: "Magelang",
    landArea: 4880,
    buildingArea: 2603,
    certificateType: "SHM",
    description:
    `- 7 menit dari Puskesmas Srumbung
      - 10 menit dari Embung Mranggen
      - 13 menit dari Jalan Raya Magelang-Yogya
      - 15 menit dari Grojogan Watu Purbo
      - 19 menit dari SMK Negeri 1 Salam`,
    status: "Lelang Segera",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1hrWmni2r1AdOkWpB4PgLaybVufkXjOIB"),
      getDriveImageUrl("https://drive.google.com/open?id=13471UWwBN58mJrxC4K88SYxQIEP7eRG2"),
      getDriveImageUrl("https://drive.google.com/open?id=1Kettsz661lrxtlL8klArKu8AlcO5nc8T"),
      getDriveImageUrl("https://drive.google.com/open?id=1lntsoF5HWPyzEXhI61-ObcljBrQBxW7U"),
    ],
    endPrice: 1537813000,
    tanggalLelang: "-",
    batasWaktuLelang: "-",
  },
  {
    id: "RLI_ELP_0033",
    title: "SEGERA LELANG RUMAH TINGGAL",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Rumah",
    location: "Desa Salam, Kec. Salam, Kab. Magelang, Jawa Tengah",
    provinsi: "Jawa Tengah",
    kota: "Magelang",
    landArea: 1470,
    buildingArea: 90,
    certificateType: "SHM",
    description:
    `- 5 menit dari Klinik Pratama H.M. Sosromiharjo
      - 7 menit dari SD Negeri Klegung 3
      - 14 menit dari Gerbang Tol Banyurejo
      - 14 menit dari Desa Wisata Kelor
      - 25 menit dari Universitas Teknologi Yogyakarta`,
    status: "Lelang Segera",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=19IdpDgjlSyhmoyXicezv7AuRv53hSflu"),
      getDriveImageUrl("https://drive.google.com/open?id=1VmWwl9QlPHys_GPWjt0k11QicuoLWM1c"),
      getDriveImageUrl("https://drive.google.com/open?id=1jfxES4TUsqxhyn_ovnI546H_bhN1bqdB")
    ],
    endPrice: 587941000,
    tanggalLelang: "-",
    batasWaktuLelang: "-",
  },
  {
    id: "RLI_ELP_0034",
    title: "SEGERA LELANG TANAH SAWAH",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Tanah",
    location: "Desa Salam, Kec. Salam, Kab. Magelang, Jawa Tengah",
    provinsi: "Jawa Tengah",
    kota: "Magelang",
    landArea: 1780,
    buildingArea: 0,
    certificateType: "SHM",
    description:
    `- 5 menit dari Klinik Pratama H.M. Sosromiharjo
      - 7 menit dari SD Negeri Klegung 3
      - 14 menit dari Gerbang Tol Banyurejo
      - 15 menit dari Desa Wisata Kelor
      - 27 menit dari Universitas Teknologi Yogyakarta`,
    status: "Lelang Segera",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1vUDoIxcK10OykkP38-aqn1viTD2Y2Jud"),
      getDriveImageUrl("https://drive.google.com/open?id=1dgInw1cLT7UgMQjzf69ac81kcf_9MLQo")
    ],
    endPrice: 373800000,
    tanggalLelang: "-",
    batasWaktuLelang: "-",
  },
  {
    id: "RLI_ELP_0035",
    title: "SEGERA LELANG GUDANG",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Gudang",
    location: "Desa Sudimoro, Kec. Srumbung Kab. Magelang, Jawa Tengah",
    provinsi: "Jawa Tengah",
    kota: "Magelang",
    landArea: 1983,
    buildingArea: 1277,
    certificateType: "SHM",
    description:
    `- 10 menit dari Taman Sabo Dam Nglumut
      - 11 menit dari Puskesmas Salam Magelang
      - 12 menit dari Jl. Raya Magelang-Yogyakarta
      - 14 menit dari Pasar Tempel Sleman
      - 14 menit dari SMKN 1 Tempel`,
    status: "Lelang Segera",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1-8OMsYtYakbMlkHNvaKeaCUcImftq2aK"),
      getDriveImageUrl("https://drive.google.com/open?id=1am5SLf8LaowWMXR_XCmJ0ClVwlQHPlS8"),
      getDriveImageUrl("https://drive.google.com/open?id=1K-nkRdhrxEFlcrSIem2cCdatCfWWOW0N"),
      getDriveImageUrl("https://drive.google.com/open?id=1f9uGRr_iXu-JRzkYQgG5xogJBBSx6CFA"),
      getDriveImageUrl("https://drive.google.com/open?id=19YmMdWA7-KkSN6SKmCl9sIpHpjyQy0vH")
    ],
    endPrice: 1077991000,
    tanggalLelang: "-",
    batasWaktuLelang: "-",
  },
  {
    id: "RLI_ELP_0036",
    title: "SEGERA LELANG TANAH SAWAH",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Tanah",
    location: "Desa Gondowangi, Kec. Sawangan Kab. Magelang, Jawa Tengah",
    provinsi: "Jawa Tengah",
    kota: "Magelang",
    landArea: 9990,
    buildingArea: 0,
    certificateType: "SHM",
    description:
    `- 4 menit dari Jalan Raya Magelang-Yogya
      - 5 menit dari Stadion Gondowangi
      - 5 menit dari SDN Gondowangi 1
      - 8 menit dari Puskesmas Mungkid
      - 16 menit dari Armada Town Square Mall`,
    status: "Lelang Segera",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1OyvLU5ufNWctNa6_iZyLJ32Pb3ohDr9P"),
      getDriveImageUrl("https://drive.google.com/open?id=1gQqVCNv5P68YLqKLlXtaq46mbd2t8L4u"),
      getDriveImageUrl("https://drive.google.com/open?id=1QkgJKSPkYDrzfdjDFytUyHAVCza_AlVE")
    ],
    endPrice: 1298700000,
    tanggalLelang: "-",
    batasWaktuLelang: "-",
  },
  {
    id: "RLI_ELP_0037",
    title: "SEGERA LELANG TANAH KOSONG",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Tanah",
    location: "Desa Gondowangi, Kec. Sawangan Kab. Magelang, Jawa Tengah",
    provinsi: "Jawa Tengah",
    kota: "Magelang",
    landArea: 8745,
    buildingArea: 0,
    certificateType: "SHM",
    description:
    `- 5 menit dari Jalan Raya Magelang-Yogya
      - 5 menit dari Stadion Gondowangi
      - 5 menit dari SDN Gondowangi 1
      - 8 menit dari Puskesmas Mungkid
      - 17 menit dari Armada Town Square Mall`,
    status: "Lelang Segera",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1v-X6hz1QblV2p8zWZ_a02X30P6llP6Cq"),
      getDriveImageUrl("https://drive.google.com/open?id=14F9FDdf4sLHDKsCzGu2A1FJpNHV3dyTd"),
      getDriveImageUrl("https://drive.google.com/open?id=1x0Uq-_pxOdJL22nCT10iO8xUmMxP4pjN"),
      getDriveImageUrl("https://drive.google.com/open?id=1Bn4FpUqCbk2rCgSeR9JGBR130L44JrjF"),
      getDriveImageUrl("https://drive.google.com/open?id=12FLFx_FrH7LT8v2AYYDdeUxV69kC_1rw")
    ],
    endPrice: 961950000,
    tanggalLelang: "-",
    batasWaktuLelang: "-",
  },
  {
    id: "RLI_ELP_0038",
    title: "SEGERA LELANG TANAH SAWAH",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Tanah",
    location: "Desa Gondowangi, Kec. Sawangan Kab. Magelang, Jawa Tengah",
    provinsi: "Jawa Tengah",
    kota: "Magelang",
    landArea: 1670,
    buildingArea: 0,
    certificateType: "SHM",
    description:
    `- 1 menit dari Stadion Gondowangi
      - 1 menit dari SDN Gondowangi 1
      - 8 menit dari Jalan Raya Magelang-Yogya
      - 9 menit dari Puskesmas Mungkid
      - 17 menit dari Armada Town Square Mall`,
    status: "Lelang Segera",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=14CxEtdWR47v8TkTcPAf0yvfMm4xlZNLY"),
      getDriveImageUrl("https://drive.google.com/open?id=1FoOFKw9ZOk7HF5ZQ6MHMroc19dnj3sbI"),
      getDriveImageUrl("https://drive.google.com/open?id=1zwuDQ5U30TGrwofGKmZZlS7OYeu9GkD_"),
      getDriveImageUrl("https://drive.google.com/open?id=10T55vHa2CI7LGO1Sl5Yl2Qiv7Zr74cnH")
    ],
    endPrice: 233800000,
    tanggalLelang: "-",
    batasWaktuLelang: "-",
  },
  {
    id: "RLI_ELP_0042",
    title: "SEGERA LELANG KANDANG AYAM DAN GUDANG",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Gudang",
    location: "Desa Sudimoro, Kec. Srumbung Kab. Magelang, Jawa Tengah",
    provinsi: "Jawa Tengah",
    kota: "Magelang",
    landArea: 27261,
    buildingArea: 9935,
    certificateType: "SHM",
    description:
    `⦁ 10 menit dari Taman Sabo Dam Nglumut 
      ⦁ 12 menit dari Jl. Raya Magelang-Yogyakarta
      ⦁ 12 menit dari Puskesmas Salam Magelang
      ⦁ 14 menit dari Pasar Tempel Sleman
      ⦁ 15 menit dari SMKN 1 Tempel`,
    status: "Lelang Segera",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=17nONxHgw8UW3bhKpY-6XKuj2uT7LedwV"),
      getDriveImageUrl("https://drive.google.com/open?id=1qWGcacQKBc_Zy9NyrGbYGwr-qxXkqdia"),
      getDriveImageUrl("https://drive.google.com/open?id=15H04BRKLtBrzBt5ye99D4SWzmLKOC_R1"),
      getDriveImageUrl("https://drive.google.com/open?id=1LHULPmX21fjwxDNK7SWg9KANIeTiCYqx"),
      getDriveImageUrl("https://drive.google.com/open?id=1At0hedFJy1VHFtN3-ONqKdoX0N_wR_9n"),
      getDriveImageUrl("https://drive.google.com/open?id=1ALgiUrpy02qGPjfC267Si-FnwbdI91Bi"),
      getDriveImageUrl("https://drive.google.com/open?id=1AdKaNOI4nDrxaq7hO-F-T6LnUDkRBPi3"),
      getDriveImageUrl("https://drive.google.com/open?id=1wFnMu_GG8Au3dsYziXddxQHcZ_cz6oIh")
    ],
    endPrice: 3808840000,
    tanggalLelang: "-",
    batasWaktuLelang: "-",
  },
  {
    id: "RLI_ELP_0043",
    title: "SEGERA LELANG TANAH KOSONG",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Tanah",
    location: "Desa Sidoagung, Kec. Tempuran Kab. Magelang, Jawa Tengah",
    provinsi: "Jawa Tengah",
    kota: "Magelang",
    landArea: 9790,
    buildingArea: 0,
    certificateType: "SHM",
    description:
    `⦁ 9 menit dari RSUD Bukit Menoreh
      ⦁ 11 mnt SMP Negeri 1 Salaman
      ⦁ 22 mnt Kampus 2 Universitas Muhammadiyah Magelang
      ⦁ 22 mnt Salut Magelang Raya
      ⦁ 24 mnt Wisata Punthuk Setumbu`,
    status: "Lelang Segera",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1xoNvfKSglVRC7doLzEhzb6eQXpUCYjvX"),
      getDriveImageUrl("https://drive.google.com/open?id=13BwpjNGX4tBfkZtsleLPe2W6U-Eg7gYo"),
      getDriveImageUrl("https://drive.google.com/open?id=1IJnpDRTR13MA1IA9llMHlxe2ndqL82Ks")
    ],
    endPrice: 881100000,
    tanggalLelang: "-",
    batasWaktuLelang: "-",
  },
  {
    id: "RLI_ELP_0044",
    title: "SEGERA LELANG TANAH KOSONG",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Tanah",
    location: "Desa Sidoagung, Kec. Tempuran Kab. Magelang, Jawa Tengah",
    provinsi: "Jawa Tengah",
    kota: "Magelang",
    landArea: 2277,
    buildingArea: 0,
    certificateType: "SHM",
    description:
    `⦁ 2 menit dari Jl. Raya Magelang-Purworejo
      ⦁ 4 menit dari Pasar Kalangan
      ⦁ 6 menit dari RSUD Bukit Menoreh
      ⦁ 8 menit dari SMA Negeri 1 Salaman
      ⦁ 9 menit dari Terminal Salaman
      ⦁ 21 menit dari Candi Borobudur Magelang`,
    status: "Lelang Segera",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1gpECisLzSoUoecPv9D44XNVtjRdr0gfN"),
      getDriveImageUrl("https://drive.google.com/open?id=1BDYyegdR64XcPvxH5TY4ZV4NLWMQME2M"),
      getDriveImageUrl("https://drive.google.com/open?id=1Z76BmQ9dbQjezu0EATROg_GbAatGtBcS")
    ],
    endPrice: 352935000,
    tanggalLelang: "-",
    batasWaktuLelang: "-",
  },
  {
    id: "RLI_ELP_0045",
    title: "SEGERA LELANG TANAH KOSONG",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Tanah",
    location: "Desa Sudimoro, Kec. Srumbung Kab. Magelang, Jawa Tengah",
    provinsi: "Jawa Tengah",
    kota: "Magelang",
    landArea: 8658,
    buildingArea: 0,
    certificateType: "SHM",
    description:
    `⦁ 10 menit dari Jl. Magelang-Yogyakarta
      ⦁ 12 menit dari Pasar Tempel
      ⦁ 15 menit dari SMKN 1 Tempel
      ⦁ 19 menit ke RSUD Sleman, Yogyakarta
      ⦁ 21 menit ke Terminal Drs. Prajitno Muntilan`,
    status: "Lelang Segera",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1yw-EXkeqHr95zvQBU9LQHxAfWvLKe99E"),
      getDriveImageUrl("https://drive.google.com/open?id=1WJgYNQBPB6IBrcd2EbJLqoNcY5nFI-mt"),
      getDriveImageUrl("https://drive.google.com/open?id=19SmvFHJaFEInfKKEX_2JbzKjWBi5WOOq")
    ],
    endPrice: 1645020000,
    tanggalLelang: "-",
    batasWaktuLelang: "-",
  },
  {
    id: "RLI_ELP_0046",
    title: "SEGERA LELANG TANAH SAWAH",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Tanah",
    location: "Desa Tanggulrejo, Kec. Tempuran, Kab. Magelang, Jawa Tengah",
    provinsi: "Jawa Tengah",
    kota: "Magelang",
    landArea: 12127,
    buildingArea: 0,
    certificateType: "SHM",
    description:
    `⦁ 6 menit dari Jl. Raya Magelang-Salaman
      ⦁ 7 menit dari SD Negeri Jambu
      ⦁ 10 menit dari Pasar Tempuran
      ⦁ 12 menit dari RSUD Bukit Menoreh
      ⦁ 15 menit dari GOR Dhananjaya Magelang`,
    status: "Lelang Segera",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1wPVz-ZXc6hxaOySEVyqmc2IfcBJU4mzf"),
      getDriveImageUrl("https://drive.google.com/open?id=1Alg7RM-jrKUMZ7eXhNOEciXMJh9FgONC"),
      getDriveImageUrl("https://drive.google.com/open?id=1qA1ERPRPgV2I0cRYf_rkb86sOrcXgVHq"),
      getDriveImageUrl("https://drive.google.com/open?id=1DteFGhsorcwdIkd5BbyohMQHCcyTUXIc"),
    ],
    endPrice: 1091430000,
    tanggalLelang: "-",
    batasWaktuLelang: "-",
  },
  {
    id: "RLI_ELP_0047",
    title: "SEGERA LELANG TANAH SAWAH",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Tanah",
    location: "Jalan Lingkungan, Desa Sudimoro, Kec. Srumbung Kab. Magelang, Jawa Tengah",
    provinsi: "Jawa Tengah",
    kota: "Magelang",
    landArea: 1780,
    buildingArea: 0,
    certificateType: "SHM",
    description:
    `⦁ 10 menit dari Jl. Magelang-Yogyakarta
      ⦁ 12 menit dari Pasar Tempel
      ⦁ 13 menit dari SMKN 1 Tempel
      ⦁ 18 menit ke RSUD Sleman, Yogyakarta
      ⦁ 20 menit ke Terminal Drs. Prajitno Muntilan`,
    status: "Lelang Segera",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1EJ-opTi7wa2cCi7m4bULVeKrievVMUFq"),
      getDriveImageUrl("https://drive.google.com/open?id=1lAlITBNzwcHl3mZfod_p98jqOPmXv_Bw"),
      getDriveImageUrl("https://drive.google.com/open?id=1_bWAn8xUJ-Eis3LjZQX8QH3501ZGeKmD")
    ],
    endPrice: 427200000,
    tanggalLelang: "-",
    batasWaktuLelang: "-",
  },
  {
    id: "RLI_ELP_0048",
    title: "SEGERA LELANG TANAH DAN POS JAGA",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Tanah",
    location: "Desa Sidoagung, Kec. Tempuran Kab. Magelang, Jawa Tengah",
    provinsi: "Jawa Tengah",
    kota: "Magelang",
    landArea: 34730,
    buildingArea: 43,
    certificateType: "SHM",
    description:
    `⦁ 2 menit dari Jl. Raya Magelang-Purworejo
      ⦁ 5 menit dari Pasar Kalangan
      ⦁ 6 menit dari SD Negeri Kalisari 1
      ⦁ 6 menit dari RSUD Bukit Menoreh
      ⦁ 9 menit dari Terminal Salaman
      ⦁ 15 menit dari Candi Borobudur Magelang`,
    status: "Lelang Segera",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1KF3SGqSRTfGZ60h2wWpjVlbpfBFFiM7L"),
      getDriveImageUrl("https://drive.google.com/open?id=1a4qeQmyW9FFh41ipjqjMr6Q23hqwVil_"),
      getDriveImageUrl("https://drive.google.com/open?id=19u1isvcIrW839awX8Xoj50KU3hcS3ql_"),
      getDriveImageUrl("https://drive.google.com/open?id=1WFfRTijfud9N3iDRC-t4yBwREuo-3Asg")
    ],
    endPrice: 5567919000,
    tanggalLelang: "-",
    batasWaktuLelang: "-",
  },
  {
    id: "RLI_ELP_0049",
    title: "SEGERA LELANG KANDANG AYAM DAN GUDANG",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Gudang",
    location: "Desa Jerukagung, Kec. Srumbung, Kab. Magelang, Jawa Tengah",
    provinsi: "Jawa Tengah",
    kota: "Magelang",
    landArea: 6450,
    buildingArea: 1958,
    certificateType: "SHM",
    description:
    `⦁ 14 mnt Pertamina Gas Station 44.564.04 Baledono
      ⦁ 18 mnt Desa Wisata Pulesari
      ⦁ 20 mnt RS Umum 'Aisyiyah Muntilan
      ⦁ 23 mnt SMA Negeri 1 Muntilan
      ⦁ 25 mnt Gerbang Tol Banyurejo`,
    status: "Lelang Segera",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=12bgqax2JvRJ8WDJxQxvjQ3X8KY6Fn-Zr"),
      getDriveImageUrl("https://drive.google.com/open?id=1I3EgdBj5NS-vuz0qcJ0wkrj88OuI27RZ"),
      getDriveImageUrl("https://drive.google.com/open?id=1qfuMbJf_0msEykXi5sEzkB4CFZF_I8no"),
      getDriveImageUrl("https://drive.google.com/open?id=1Wc8wHHiJBkyfsO44uWleOSk_r-TRC3vm")
    ],
    endPrice: 1609156000,
    tanggalLelang: "-",
    batasWaktuLelang: "-",
  },
  {
    id: "RLI_ELP_0050",
    title: "SEGERA LELANG TANAH SAWAH",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Tanah",
    location: "Desa Gondowangi, Kec. Sawangan Kab. Magelang, Jawa Tengah",
    provinsi: "Jawa Tengah",
    kota: "Magelang",
    landArea: 2440,
    buildingArea: 0,
    certificateType: "SHM",
    description:
    `⦁ 1 menit dari Stadion Gondowangi
      ⦁ 1 menit dari SDN Gondowangi 1
      ⦁ 8 menit dari Jalan Raya Magelang-Yogya
      ⦁ 9 menit dari Puskesmas Mungkid
      ⦁ 17 menit dari Armada Town Square Mall`,
    status: "Lelang Segera",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1Fpnvs_HHnu-XROzn_b1u5ZyBu-DQdMJ2"),
      getDriveImageUrl("https://drive.google.com/open?id=14zkVMYlarW9QPqK_-FqchJyozLyfzO_-"),
      getDriveImageUrl("https://drive.google.com/open?id=1DeOmZsUDk_u7Ay7lebQXnzHGfMQCQ8Lu")
    ],
    endPrice: 317200000,
    tanggalLelang: "-",
    batasWaktuLelang: "-",
  },
  {
    id: "RLI_ELP_0052", // <-- CV. Aulian Jaya
    title: "AGUNAN LELANG HOTEL",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Hotel",
    location: "Jalan Tlogo Indah No. 64, Kel. Tlogomas, Kec. Lowokwaru, Kota Malang",
    provinsi: "Jawa Timur",
    kota: "Malang",
    landArea: 318,
    buildingArea: 922,
    certificateType: "SHM",
    description:
    `- 2 menit dari Universitas Islam Malang
      - 2 menit dari Mall Dinoyo City
      - 3 menit dari RSI UNISMA
      - 10 menit dari Halte Veteran Kota Malang
      - 10 menit dari Taman Rekreasi Sengkaling`,
    status: "Lelang Aktif",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=13fG8bethayU5SJcvK2MqrvZ_q2IIwQTI"),
      getDriveImageUrl("https://drive.google.com/open?id=1yF66lt1n4NaB-HuIZ6bmXXmnEgFVxn28"),
      getDriveImageUrl("https://drive.google.com/open?id=17ZfGXcZtjgyb7gzIOSzq5Z76SV64Rv62"),
      getDriveImageUrl("https://drive.google.com/open?id=1gZ7b4DoeELNYbLOQmz7k-z5J8JNIV_oH"),
      getDriveImageUrl("https://drive.google.com/open?id=1wbGE7udF_onObBPMvRt0QBD5lx6timOr"),
      getDriveImageUrl("https://drive.google.com/open?id=1108vTrUapr1lFWRqf5p2KB3u7nlR-o_L"),
      getDriveImageUrl("https://drive.google.com/open?id=1Oc1eswlc96Naw0U2113FrGPcEfOXwvut"),
      getDriveImageUrl("https://drive.google.com/open?id=1Anp6KJTE3VBUDatfkBXHbszlVfnEzmbU"),
      getDriveImageUrl("https://drive.google.com/open?id=1ZM3tdpZ-8JsQRakEpePVbUBP8TamZVKV")
    ],
    endPrice: 2856000000,
    tanggalLelang: "2026-03-31",
    batasWaktuLelang: "-",
    jamLelang: "10:10 WIB",
  },
   {
    id: "RLI_ELP_0053", // Hendar
    title: "AGUNAN LELANG KIOS",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Toko",
    location: "Jl. Siliwangi RT.001 RW.002, Kel. Sukasari, Kec. Bogor Timur, Kota Bogor, Jawa Barat",
    provinsi: "Jawa Barat",
    kota: "Bogor",
    landArea: 20,
    buildingArea: 20,
    certificateType: "SHM",
    description:
    `- 1 menit dari Rumah Sakit Vania
      - 12 menit dari Stasiun Batutulis
      - 14 menit dari Lippo Plaza Ekalokasari
      - 17 menit dari Universitas Pakuan
      - 20 menit dari Alun-Alun Bogor`,
    status: "Lelang Aktif",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1qnRBp_7Ox9GiH7wYnL7Djvwy38D761Sj"),
      getDriveImageUrl("https://drive.google.com/open?id=1dapo7PTc5ib3HpYN9HCIcLGxJZxxXXb8"),
      getDriveImageUrl("https://drive.google.com/open?id=1zz_1M_s0D1fJO-baYl7qrHpigavXwrQE"),
      getDriveImageUrl("https://drive.google.com/open?id=1-38wRMuHIEK863Q_zmeeBNJNK5nnmS6q"),
      getDriveImageUrl("https://drive.google.com/open?id=12wpweOuhWeapw9OcdtbfRH8ilUT2TNNA")
    ],
    endPrice: 480000000,
    tanggalLelang: "2026-07-07",
    batasWaktuLelang: "-",
    jamLelang: "09:40 WIB",
  },
  {
    id: "RLI_ELP_0054",
    title: "SEGERA LELANG RUMAH TINGGAL",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Rumah",
    location: " Kampung Railat No. 40, 76 & 51, RT.002 RW.007, Kel. Leuwinanggung, Kec. Tapos, Kotamadya Depok, Jawa Barat",
    provinsi: "Jawa Barat",
    kota: "Depok",
    landArea: 374,
    buildingArea: 142,
    certificateType: "SHM",
    description:
    `- 3 menit dari SMA Negeri 7 Kota Depok
      - 12 menit dari Mall Ciputra Cibubur
      - 12 menit dari Gerbang Tol Cimanggis
      - 16 menit dari Puskesmas Sukatani
      - 19 menit dari Halte Transjakarta Cibubur Junction`,
    status: "Lelang Segera",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1K783-TyVv-Xo61LQFSTO_NCARuolsUC6"),
      getDriveImageUrl("https://drive.google.com/open?id=1dfYE8-gUQx5vLp-nrD0O__tM-ZZU8ATa"),
      getDriveImageUrl("https://drive.google.com/open?id=1fici7SDaI8N9ZWR1RaaEcSbJ9SIL6rwZ"),
      getDriveImageUrl("https://drive.google.com/open?id=1ta2jzf_S4TGOV4VM7s3DdvYtWNcCGj7V"),
      getDriveImageUrl("https://drive.google.com/open?id=1Ib2Jh5NBIElk2nQXBCO1L2fAMdbUIjuL"),
      getDriveImageUrl("https://drive.google.com/open?id=1P-TgIcqr5tNyp2ZOygJ_YFm7OmHScPuh"),
      getDriveImageUrl("https://drive.google.com/open?id=1Lg76lxMkmlJd9Vv6D5gur6nDbFcgbQuZ")
    ],
    endPrice: 1519600000,
    tanggalLelang: "-",
    batasWaktuLelang: "-",
  },
  {
    id: "RLI_ELP_0055", // <-- Wisang Labimba
    title: "AGUNAN LELANG RUMAH TINGGAL",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Rumah",
    location: "Jl. H. Nasa Syamsudin No. 48E, RT.002 RW.007 Kel. Kedaung, Kec. Pamulang Kota, Tangerang Selatan",
    provinsi: "Banten",
    kota: "Tangerang Selatan",
    landArea: 161,
    buildingArea: 110,
    certificateType: "SHM",
    description:
    `- 9 menit dari RSU Hermina Ciputat
      - 13 menit dari Living Plaza Ciputat
      - 13 menit dari Stasiun Jurangmangu
      - 13 menit dari UIN Syarif Hidayatullah
      - 15 menit dari Gerbang Tol Pamulang`,
    status: "Lelang Aktif",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=16KwUBNpb1R6NdiAfpL7CuOobVyUBwNfc"),
      getDriveImageUrl("https://drive.google.com/open?id=19l2Y6tNhwtl9crj2qDx5XrYL0Gd7HKEz"),
      getDriveImageUrl("https://drive.google.com/open?id=17ZdQFKFnhhAcXifujEyyu_kk-68qtMbk"),
      getDriveImageUrl("https://drive.google.com/open?id=1F_IbSNwONYfncML2sBFyKLVIVk-nPOJk"),
      getDriveImageUrl("https://drive.google.com/open?id=1p8_Cxh8vKLoI1-2g6GVJlMFdHI12fOLS"),
      getDriveImageUrl("https://drive.google.com/open?id=1f1Sb8PJlKFPI7XJw9_GPt__cceLeTSZU")
    ],
    endPrice: 776000000,
    tanggalLelang: "2026-10-13",
    batasWaktuLelang: "-",
    jamLelang: "09:40 WIB",
  },
    {
    id: "RLI_ELP_0056",
    title: "AGUNAN LELANG RUMAH TINGGAL",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Rumah",
    location: "Duren Panjer RT.003 RW.002, Desa Tunggalpager, Kec. Pungging, Kab. Mojokerto, Jawa Timur",
    provinsi: "Jawa Timur",
    kota: "Mojokerto",
    landArea: 1.131,
    buildingArea: 865,
    certificateType: "SHM",
    description:
    `- 4 menit dari RSUD Prof. Dr. Soekandar
      - 6 menit dari Pasar Raya Mojosari
      - 8 menit dari SMKN 1 Pungging
      - 8 menit dari Stadion Gelora Gajah Mada
      - 12 menit dari Alun Alun Ngoro Mojokerto`,
    status: "Lelang Aktif",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1zMgODqhHNIp47Jt3fwbNkZhbGtE8Qi5S"),
      getDriveImageUrl("https://drive.google.com/open?id=1zfCNY1GCAE7I_cgRtInJYUE7iDGINpBP"),
      getDriveImageUrl("https://drive.google.com/open?id=13GG_5vN36OtN_6gS72VIu1Mn_uONerpk"),
      getDriveImageUrl("https://drive.google.com/open?id=1LB3tT-zm98Ib-qyu1WsrS9caJJYY31QW")
    ],
    endPrice: 1475000000,
    tanggalLelang: "2026-02-13",
    batasWaktuLelang: "-",
    jamLelang: "10:00 WIB",
  },
    {
    id: "RLI_ELP_0057", // Sumber Mulyo
    title: "AGUNAN LELANG PABRIK DAN GUDANG",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Gudang",
    location: "Jl. KH. Romli Tamim No. 18, Kel. Jelakombo, Kec. Jombang, Kab. Jombang",
    provinsi: "Jawa Timur",
    kota: "Jombang",
    landArea: 1110,
    buildingArea: 125,
    certificateType: "SHM",
    description:
    `- 1 menit dari Pasar Kebon
      - 6 menit dari SD Negeri Karangasem
      - 9 menit dari Rumah Sakit Sido Waras
      - 12 menit dari Stadion Gelora Gajah Mada
      - 12 menit dari Kolam Renang Vanda Tirta`,
    status: "Lelang Aktif",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1qavcAEmbR0Z1C0c6zJMSGPT2HuTneNbi"),
      getDriveImageUrl("https://drive.google.com/open?id=1BsEoX546T7pskXa0GxJTB2CkADNEqjeM"),
      getDriveImageUrl("https://drive.google.com/open?id=1Eqi_j3fu78Bjxcw15rvP4-8QJRF-qm19"),
      getDriveImageUrl("https://drive.google.com/open?id=1lAIJomju7lZFR7u2CHJMVUJhaFtb6YVL")
    ],
    endPrice: 6500000000,
     tanggalLelang: "2026-06-11",
    batasWaktuLelang: "-",
    jamLelang: "11:00 WIB",
  },
      {
    id: "RLI_ELP_0058", // <-- Sinta Wati
    title: "AGUNAN LELANG RUMAH TINGGAL",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Rumah",
    location: " Jl. Damai Ujung (Gang H. Hamim) No. 72, RT.009 RW.003, Kel. Cipete Utara, Kec. Kebayoran Baru, Kotamdya Jakarta Selatan, DKI Jakarta",
    provinsi: "Jakarta Selatan",
    kota: "DKI Jakarta",
    landArea: 87,
    buildingArea: 58,
    certificateType: "SHM",
    description:
    `- 7 menit dari RSUD Kebayoran Baru
      - 8 menit dari MRT Haji Nawi
      - 10 menit dari Lippo Mall Kemang
      - 11 menit dari Taman Literasi Martha Tiahahu
      - 12 menit dari Blok M Square`,
    status: "Lelang Aktif",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1Exj3gXCVG_mQ48ZcT_jh6sV1Rif4rMMd"),
      getDriveImageUrl("https://drive.google.com/open?id=1cfWGmMY4rKHZ5t9ccX8RT9DVe0qCGkZl"),
      getDriveImageUrl("https://drive.google.com/open?id=1VIOJjmXKOAhUNuLMNu-pJ1ycf4OsRzI5"),
      getDriveImageUrl("https://drive.google.com/open?id=1CCFSA2gHwkhnjGGOlZRyZtVSnWsy3AMz"),
      getDriveImageUrl("https://drive.google.com/open?id=1NlhYpwe7QfPtMSgMStJZg3nLCgkKbiWX")
    ],
    endPrice: 950040000,
     tanggalLelang: "2026-09-29",
    batasWaktuLelang: "-",
    jamLelang: "10:25 WIB",
  },
      {
    id: "RLI_ELP_0059",
    title: "AGUNAN LELANG RUMAH TINGGAL", // Oey Kim Foe
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Rumah",
    location: " Jalan Kapuk Muara No. 25, RT.007 RW 004, Kel. Kapuk Muara, Kec. Penjaringan, Kotamadya Jakarta Utara, DKI Jakarta",
    provinsi: "Jakarta Utara",
    kota: "DKI Jakarta",
    landArea: 27,
    buildingArea: 52.5,
    certificateType: "SHM",
    description:
    `- 3 menit dari Hari Hari Pasar Swalayan Duta Harapan Indah
      - 5 menit dari SMP Negeri 112 Jakarta
      - 6 menit dari Puskesmas Penjaringan
      - 6 menit dari Halte Kampung Gusti
      - 10 menit dari Penjaringan City Forest Park`,
    status: "Lelang Aktif",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1SuyraJ2sEqIJ5Ou20rvr-qIKcPc1IiPI"),
      getDriveImageUrl("https://drive.google.com/open?id=1PnpTu73Esed-S5WuhnQg2SWUEXT3gkvr"),
      getDriveImageUrl("https://drive.google.com/open?id=1IZ-CR4ksB3UpllvnzxU1mrT2DgGSo8NP"),
      getDriveImageUrl("https://drive.google.com/open?id=1W6K08EqxV61SPRt_0uPUwgIg4KL01RYG"),
      getDriveImageUrl("https://drive.google.com/open?id=1IEzwtFD8XlDs-Gulxp6Ab5yc5CvN1sIV")
    ],
    endPrice: 114700000,
    tanggalLelang: "2026-11-26",
    batasWaktuLelang: "-",
    jamLelang: "14:35 WIB",
  },
      {
    id: "RLI_ELP_0060", // <-- Momon
    title: "AGUNAN LELANG RUMAH TINGGAL",
    isHidden: true, // <-- Tambahkan ini untuk menyembunyikan
    type: "Rumah",
    location: "Kampung Poncol Jl. Harapan II No. 8 RT.003 RW.002 Kel. Cipadu Kec. Larangan, Kota Tangerang",
    provinsi: "Banten",
    kota: "Tangerang",
    landArea: 58,
    buildingArea: 113,
    certificateType: "SHM",
    description:
    `- 4 menit dari RS Murni Teguh Ciledug
      - 5 menit dari Universitas Budi Luhur
      - 8 menit dari Halte Puribeta 2
      - 8 menit dari Puri Beta Waterpark
      - 11 menit dari Ciplaz Ciledug`,
    status: "Lelang Aktif",
    image: [
      getDriveImageUrl("https://drive.google.com/open?id=1zkBKjeupJhoCVkDrZQl4Y_tr4j6bnmrh"),
      getDriveImageUrl("https://drive.google.com/open?id=1x0TbUEC2_GIXcz86n-i1h1bt7YdPLQUA"),
      getDriveImageUrl("https://drive.google.com/open?id=1t_xZGjcRvyG27z5ustODzcW6-d79OKlZ")
    ],
    endPrice: 580200000,
    tanggalLelang: "2026-06-04",
    batasWaktuLelang: "-",
    jamLelang: "10:45 WIB",
  },
];// Helper: Get unique provinces from all properties
export const getUniqueProvinces = (): string[] => {
  const allProvinces = [
    ...properties.map(p => p.provinsi),
    ...lelangProperties.map(p => p.provinsi)
  ];
  return Array.from(new Set(allProvinces)).sort();
};

// Helper: Get cities by province from all properties
export const getCitiesByProvince = (provinsi: string): string[] => {
  const allCities = [
    ...properties.filter(p => p.provinsi === provinsi).map(p => p.kota),
    ...lelangProperties.filter(p => p.provinsi === provinsi).map(p => p.kota)
  ];
  return Array.from(new Set(allCities)).sort();
};

// Helper: Get all unique property types
export const getPropertyTypes = (): PropertyType[] => {
  return ["Rumah", "Ruko", "Villa", "Apartemen", "Tanah", "Gudang"];
};