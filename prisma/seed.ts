import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import * as bcrypt from 'bcrypt';
import 'dotenv/config';

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! });
const prisma = new PrismaClient({ adapter });

async function main() {
    console.log('🌱 Seeding database...');

    // Create default admin
    const hashedPassword = await bcrypt.hash('admin123', 10);
    const admin = await prisma.admin.upsert({
        where: { username: 'admin' },
        update: {},
        create: {
            username: 'admin',
            password: hashedPassword,
            nama: 'Super Admin BEM FSM',
            role: 'SUPER_ADMIN',
        },
    });
    console.log(`✅ Admin created: ${admin.username}`);

    // Create sample Bidang/Biro
    const bidangAkademik = await prisma.bidangBiro.upsert({
        where: { slug: 'bidang-akademik' },
        update: {},
        create: {
            nama: 'Bidang Akademik',
            slug: 'bidang-akademik',
            deskripsi: 'Bidang yang menangani urusan akademik mahasiswa FSM',
            tipe: 'BIDANG',
        },
    });

    const biroMedia = await prisma.bidangBiro.upsert({
        where: { slug: 'biro-media-dan-informasi' },
        update: {},
        create: {
            nama: 'Biro Media dan Informasi',
            slug: 'biro-media-dan-informasi',
            deskripsi: 'Biro yang menangani media dan informasi BEM FSM',
            tipe: 'BIRO',
        },
    });

    console.log(`✅ Bidang/Biro created: ${bidangAkademik.nama}, ${biroMedia.nama}`);

    // Create sample Anggota
    const anggota1 = await prisma.anggota.create({
        data: {
            bidangBiroId: bidangAkademik.id,
            nama: 'Ahmad Rizki',
            jabatan: 'Kepala Bidang',
            angkatan: '2022',
        },
    });

    const anggota2 = await prisma.anggota.create({
        data: {
            bidangBiroId: biroMedia.id,
            nama: 'Siti Nurhaliza',
            jabatan: 'Kepala Biro',
            angkatan: '2022',
        },
    });

    console.log(`✅ Anggota created: ${anggota1.nama}, ${anggota2.nama}`);

    // Create sample Proker
    const proker1 = await prisma.proker.create({
        data: {
            bidangBiroId: bidangAkademik.id,
            nama: 'Seminar Nasional',
            deskripsi: 'Seminar nasional bertema teknologi dan inovasi',
            tanggalMulai: new Date('2024-06-01'),
            tanggalSelesai: new Date('2024-06-02'),
            status: 'BELUM_MULAI',
        },
    });

    console.log(`✅ Proker created: ${proker1.nama}`);

    // Create sample Agenda
    await prisma.agenda.create({
        data: {
            prokerId: proker1.id,
            judul: 'Rapat Persiapan Seminar',
            deskripsi: 'Pembahasan konsep dan pembagian tugas',
            waktuMulai: new Date('2024-05-20T09:00:00Z'),
            waktuSelesai: new Date('2024-05-20T12:00:00Z'),
            lokasi: 'Ruang Rapat FSM Lt.2',
            status: 'UPCOMING',
        },
    });

    console.log('✅ Agenda created');

    // Create sample Post Acara
    await prisma.postAcara.create({
        data: {
            prokerId: proker1.id,
            anggotaId: anggota1.id,
            judul: 'Recap Seminar Nasional 2024',
            slug: 'recap-seminar-nasional-2024',
            konten: '<p>Seminar nasional yang diselenggarakan BEM FSM telah berlangsung sukses...</p>',
            status: 'PUBLISHED',
            publishedAt: new Date(),
        },
    });

    console.log('✅ Post Acara created');

    // Create sample Instapost
    await prisma.instapost.create({
        data: {
            prokerId: proker1.id,
            caption: '🎓 Seminar Nasional BEM FSM 2024! Yuk ikutan!',
            gambarUrl: 'https://via.placeholder.com/1080x1080',
            linkInstagram: 'https://instagram.com/p/example',
            tanggalPost: new Date(),
        },
    });

    console.log('✅ Instapost created');
    console.log('\n🎉 Seeding selesai!');
    console.log('📧 Login admin: username=admin, password=admin123');
}

main()
    .catch((e) => {
        console.error('❌ Seeding error:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
