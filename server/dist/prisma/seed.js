"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("../src/config/env");
const client_1 = require("@prisma/client");
const bcrypt_1 = __importDefault(require("bcrypt"));
const prisma = new client_1.PrismaClient();
async function main() {
    console.log('🌱 Starting database seed...');
    // Clean existing data (for demo purposes)
    console.log('🧹 Cleaning existing data...');
    await prisma.campaignExpense.deleteMany();
    await prisma.campaignChannel.deleteMany();
    await prisma.referralVisit.deleteMany();
    await prisma.registration.deleteMany();
    await prisma.ambassador.deleteMany();
    await prisma.profile.deleteMany();
    await prisma.user.deleteMany();
    await prisma.campaign.deleteMany();
    await prisma.college.deleteMany();
    // Create Colleges
    console.log('🏫 Creating colleges...');
    const colleges = await Promise.all([
        prisma.college.create({
            data: { name: 'CBIT Hyderabad', location: 'Hyderabad', state: 'Telangana' }
        }),
        prisma.college.create({
            data: { name: 'VNR VJIET', location: 'Hyderabad', state: 'Telangana' }
        }),
        prisma.college.create({
            data: { name: 'Osmania University', location: 'Hyderabad', state: 'Telangana' }
        }),
        prisma.college.create({
            data: { name: 'JNTU Hyderabad', location: 'Hyderabad', state: 'Telangana' }
        }),
        prisma.college.create({
            data: { name: 'BITS Pilani Hyderabad', location: 'Hyderabad', state: 'Telangana' }
        }),
        prisma.college.create({
            data: { name: 'IIIT Hyderabad', location: 'Hyderabad', state: 'Telangana' }
        }),
        prisma.college.create({
            data: { name: 'Woxsen University', location: 'Hyderabad', state: 'Telangana' }
        }),
        prisma.college.create({
            data: { name: 'Mahindra University', location: 'Hyderabad', state: 'Telangana' }
        }),
        prisma.college.create({
            data: { name: 'GRIET Hyderabad', location: 'Hyderabad', state: 'Telangana' }
        }),
        prisma.college.create({
            data: { name: 'Vasavi College', location: 'Hyderabad', state: 'Telangana' }
        })
    ]);
    console.log(`✅ Created ${colleges.length} colleges`);
    // Create Admin User
    console.log('👤 Creating admin user...');
    const adminPassword = await bcrypt_1.default.hash('ChangeMe#2026', 10);
    const admin = await prisma.user.create({
        data: {
            email: 'admin@campusgrowth.in',
            passwordHash: adminPassword,
            role: 'ADMIN',
            profile: {
                create: {
                    fullName: 'CampusGrowth Admin',
                    phone: '9876543210'
                }
            }
        }
    });
    console.log('✅ Admin user created: admin@campusgrowth.in / ChangeMe#2026');
    // Create Campaign
    console.log('📢 Creating campaign...');
    const startDate = new Date();
    const endDate = new Date();
    endDate.setDate(endDate.getDate() + 7);
    const campaign = await prisma.campaign.create({
        data: {
            name: 'Build Your First AI Project in 60 Minutes',
            description: 'Free online workshop for final-year engineering students',
            targetRegistrations: 500,
            totalBudget: 2000,
            startDate,
            endDate,
            status: 'ACTIVE',
            workshopDetails: 'Learn to build an AI-powered project in 60 minutes',
            enforceCapacity: true
        }
    });
    console.log('✅ Campaign created');
    // Create Campaign Channels
    console.log('📺 Creating campaign channels...');
    await Promise.all([
        prisma.campaignChannel.create({
            data: { campaignId: campaign.id, channelName: 'Instagram', allocatedBudget: 700 }
        }),
        prisma.campaignChannel.create({
            data: { campaignId: campaign.id, channelName: 'Ambassador Incentives', allocatedBudget: 800 }
        }),
        prisma.campaignChannel.create({
            data: { campaignId: campaign.id, channelName: 'Creative Materials', allocatedBudget: 300 }
        }),
        prisma.campaignChannel.create({
            data: { campaignId: campaign.id, channelName: 'Contingency', allocatedBudget: 200 }
        })
    ]);
    // Create Ambassadors
    console.log('🎯 Creating ambassadors...');
    const ambassadorNames = [
        { name: 'Nikhil Raina', collegeId: colleges[0].id, email: 'nikhil1@example.com' },
        { name: 'Rahul Sharma', collegeId: colleges[1].id, email: 'rahul2@example.com' },
        { name: 'Ananya Reddy', collegeId: colleges[2].id, email: 'ananya3@example.com' },
        { name: 'Priya Patel', collegeId: colleges[0].id, email: 'priya4@example.com' },
        { name: 'Amit Kumar', collegeId: colleges[3].id, email: 'amit5@example.com' },
        { name: 'Sneha Verma', collegeId: colleges[1].id, email: 'sneha6@example.com' },
        { name: 'Vikram Singh', collegeId: colleges[4].id, email: 'vikram7@example.com' },
        { name: 'Divya Nair', collegeId: colleges[5].id, email: 'divya8@example.com' },
        { name: 'Karthik Raj', collegeId: colleges[0].id, email: 'karthik9@example.com' },
        { name: 'Meera Iyer', collegeId: colleges[6].id, email: 'meera10@example.com' },
        { name: 'Arjun Das', collegeId: colleges[7].id, email: 'arjun11@example.com' },
        { name: 'Lakshmi Rao', collegeId: colleges[8].id, email: 'lakshmi12@example.com' },
        { name: 'Rohan Gupta', collegeId: colleges[9].id, email: 'rohan13@example.com' },
        { name: 'Sanya Khan', collegeId: colleges[2].id, email: 'sanya14@example.com' },
        { name: 'Aditya Prasad', collegeId: colleges[3].id, email: 'aditya15@example.com' }
    ];
    const ambassadors = await Promise.all(ambassadorNames.map(async (amb, index) => {
        const collegeCode = colleges.find(c => c.id === amb.collegeId)?.name.substring(0, 4).toUpperCase() || 'COLL';
        const namePart = amb.name.split(' ')[0].substring(0, 6).toUpperCase();
        const referralCode = `${collegeCode}_${namePart}${String(index + 1).padStart(2, '0')}`;
        const password = await bcrypt_1.default.hash('Ambassador#2026', 10);
        const user = await prisma.user.create({
            data: {
                email: amb.email,
                passwordHash: password,
                role: 'AMBASSADOR',
                profile: {
                    create: {
                        fullName: amb.name,
                        phone: `9876543${String(index).padStart(3, '0')}`,
                        collegeId: amb.collegeId
                    }
                }
            }
        });
        return prisma.ambassador.create({
            data: {
                userId: user.id,
                collegeId: amb.collegeId,
                name: amb.name,
                email: amb.email,
                phone: `9876543${String(index).padStart(3, '0')}`,
                referralCode,
                status: 'ACTIVE'
            }
        });
    }));
    console.log(`✅ Created ${ambassadors.length} ambassadors`);
    // Create Sample Registrations
    console.log('📝 Creating sample registrations...');
    const sampleNames = [
        'Aarav Sharma', 'Vihaan Patel', 'Aditya Kumar', 'Sai Krishna', 'Rohan Das',
        'Arjun Reddy', 'Karthik Menon', 'Nikhil Verma', 'Rahul Nair', 'Vikram Singh',
        'Amit Bansal', 'Siddharth Rao', 'Venkat Reddy', 'Prakash Kumar', 'Deepak Yadav',
        'Suresh Iyer', 'Ramesh Gupta', 'Mahesh Kumar', 'Dinesh Sharma', 'Sunil Verma'
    ];
    const branches = ['CSE', 'IT', 'AIML', 'AIDS', 'ECE', 'EEE', 'Mechanical', 'Civil'];
    const sources = ['whatsapp', 'instagram', 'email', 'college_clubs', 'campus_ambassadors', 'direct'];
    const academicYears = ['1st year', '2nd year', '3rd year', '4th year (final year)'];
    for (let i = 0; i < 100; i++) {
        const randomCollege = colleges[Math.floor(Math.random() * colleges.length)];
        const randomAmbassador = ambassadors[Math.floor(Math.random() * ambassadors.length)];
        const randomBranch = branches[Math.floor(Math.random() * branches.length)];
        const randomSource = sources[Math.floor(Math.random() * sources.length)];
        const randomYear = academicYears[Math.floor(Math.random() * academicYears.length)];
        await prisma.registration.create({
            data: {
                registrationCode: `CG${Date.now().toString(36).toUpperCase()}${Math.random().toString(36).substring(2, 6).toUpperCase()}`,
                fullName: sampleNames[i % sampleNames.length] + ` ${i}`,
                email: `student${i}@example.com`,
                phone: `9876543${String(i).padStart(3, '0')}`,
                collegeId: randomCollege.id,
                branch: randomBranch,
                academicYear: randomYear,
                graduationYear: 2025 + Math.floor(Math.random() * 3),
                ambassadorId: Math.random() > 0.3 ? randomAmbassador.id : null,
                campaignId: campaign.id,
                source: randomSource,
                status: Math.random() > 0.2 ? 'VERIFIED' : 'PENDING'
            }
        });
    }
    console.log('✅ Created 100 sample registrations');
    // Create Sample Referral Visits
    console.log('🔗 Creating sample referral visits...');
    for (let i = 0; i < 200; i++) {
        const randomAmbassador = ambassadors[Math.floor(Math.random() * ambassadors.length)];
        const randomSource = sources[Math.floor(Math.random() * sources.length)];
        await prisma.referralVisit.create({
            data: {
                ambassadorId: randomAmbassador.id,
                campaignId: campaign.id,
                visitorIdentifier: `visitor${i}@example.com`,
                source: randomSource,
                eventType: Math.random() > 0.5 ? 'CLICK' : (Math.random() > 0.5 ? 'FORM_START' : 'REGISTRATION')
            }
        });
    }
    console.log('✅ Created 200 sample referral visits');
    // Create Sample Expenses
    console.log('💰 Creating sample expenses...');
    await Promise.all([
        prisma.campaignExpense.create({
            data: {
                campaignId: campaign.id,
                category: 'Instagram Promotion',
                description: 'Instagram ads for campaign promotion',
                amount: 350,
                expenseDate: new Date()
            }
        }),
        prisma.campaignExpense.create({
            data: {
                campaignId: campaign.id,
                category: 'Creative Materials',
                description: 'Design and printing of promotional materials',
                amount: 150,
                expenseDate: new Date()
            }
        }),
        prisma.campaignExpense.create({
            data: {
                campaignId: campaign.id,
                category: 'Ambassador Incentives',
                description: 'Partial payment to top performers',
                amount: 400,
                expenseDate: new Date()
            }
        })
    ]);
    console.log('✅ Created sample expenses');
    console.log('🎉 Database seed completed successfully!');
    console.log('\n📋 Demo Credentials:');
    console.log('   Admin: admin@campusgrowth.in / ChangeMe#2026');
    console.log('   Ambassadors: nikhil1@example.com / Ambassador#2026 (and similar for others)');
}
main()
    .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
