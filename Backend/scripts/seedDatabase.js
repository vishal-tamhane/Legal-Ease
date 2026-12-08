const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

// Import models
const User = require('../models/User');
const EFiledCase = require('../models/EFiledCase');
const { categoryFromLabel } = require('../constants/caseCategories');
const Meeting = require('../models/Meeting');

// Demo data
const demoUsers = [
  {
    email: 'suresh.judge@legalease.test',
    password: 'demo123',
    fullName: 'Suresh Judge',
    role: 'judge',
    profile: {
      phoneNumber: '+1-555-0101',
      address: '123 Court House Square, Legal City, LC 12345',
      courtId: 'COURT001',
      jurisdiction: ['civil', 'criminal', 'family']
    }
  },
  {
    email: 'mahesh.judge@legalease.test',
    password: 'demo123',
    fullName: 'Mahesh Judge',
    role: 'judge',
    profile: {
      phoneNumber: '+1-555-0102',
      address: '456 Justice Ave, Legal City, LC 12346',
      courtId: 'COURT002',
      jurisdiction: ['commercial', 'civil']
    }
  },
  {
    email: 'arjun.lawyer@legalease.test',
    password: 'demo123',
    fullName: 'Arjun Lawyer',
    role: 'lawyer',
    profile: {
      phoneNumber: '+1-555-0201',
      address: '789 Law Street, Legal City, LC 12347',
      barNumber: 'BAR12345',
      // Category keys from constants/caseCategories.js, so "Find a lawyer" can match them
      specialization: ['civil', 'consumer'],
      practiceLocations: [{ state: 'Maharashtra', district: 'Pune' }],
      bio: 'Civil and consumer disputes, property and contract matters.',
      yearsOfExperience: 8,
      cases: { active: 15, completed: 42 },
      ratings: { average: 4.7, total: 28 }
    }
  },
  {
    email: 'karan.lawyer@legalease.test',
    password: 'demo123',
    fullName: 'Karan Lawyer',
    role: 'lawyer',
    profile: {
      phoneNumber: '+1-555-0202',
      address: '321 Legal Plaza, Legal City, LC 12348',
      barNumber: 'BAR67890',
      specialization: ['criminal', 'family'],
      practiceLocations: [{ state: 'Maharashtra', district: '' }, { state: 'Delhi', district: 'New Delhi' }],
      bio: 'Criminal defence and family law. Practises across Maharashtra and in New Delhi.',
      yearsOfExperience: 12,
      cases: { active: 8, completed: 67 },
      ratings: { average: 4.9, total: 45 }
    }
  },
  {
    email: 'ram.litigant@legalease.test',
    password: 'demo123',
    fullName: 'Ram Litigant',
    role: 'litigant',
    profile: {
      phoneNumber: '+1-555-0301',
      address: '555 Main Street, Legal City, LC 12349'
    }
  },
  {
    email: 'shyam.litigant@legalease.test',
    password: 'demo123',
    fullName: 'Shyam Litigant',
    role: 'litigant',
    profile: {
      phoneNumber: '+1-555-0302',
      address: '777 Oak Avenue, Legal City, LC 12350'
    }
  },
  {
    email: 'amit.admin@legalease.test',
    password: 'demo123',
    fullName: 'Amit Admin',
    role: 'admin',
    profile: {
      phoneNumber: '+1-555-0001',
      address: 'Legal-Ease HQ, Tech City, TC 54321'
    }
  }
];

const demoCases = [
  {
    litigant: {
      name: 'Ram Litigant',
      mobileNumber: '+1-555-301-0001',
      aadharNumber: '123456789012',
      address: '555 Main Street, Legal City',
      state: 'Legal State',
      district: 'Legal District'
    },
    case: {
      courtType: 'District Court',
      caseType: 'Civil',
      causeOfAction: 'Property Damage',
      dateOfAction: new Date('2024-01-10'),
      subject: 'Construction defects causing property damage',
      valuation: '$50,000',
      causeAgainstWhom: 'Shinde Constructions Pvt. Ltd.',
      actDetails: 'Breach of construction contract',
      sectionDetails: 'Section 73 of Indian Contract Act',
      relief: 'Compensation for damages and repair costs'
    },
    status: 'approved',
    filingDate: new Date('2024-01-15'),
    caseNumber: 'CIVIL-2024-001'
  },
  {
    litigant: {
      name: 'Shyam Litigant',
      mobileNumber: '+1-555-302-0002',
      aadharNumber: '123456789013',
      address: '777 Oak Avenue, Legal City',
      state: 'Legal State',
      district: 'Legal District'
    },
    case: {
      courtType: 'District Court',
      caseType: 'Criminal',
      causeOfAction: 'Theft',
      dateOfAction: new Date('2024-01-25'),
      subject: 'Theft of retail merchandise',
      valuation: '$2,500',
      causeAgainstWhom: 'State vs Rahul Verma',
      actDetails: 'Theft under Section 379 IPC',
      sectionDetails: 'Section 379 of Indian Penal Code',
      relief: 'Criminal prosecution'
    },
    status: 'processing',
    filingDate: new Date('2024-02-01'),
    caseNumber: 'CRIMINAL-2024-002'
  },
  {
    litigant: {
      name: 'Sunita Deshmukh',
      mobileNumber: '+1-555-303-0003',
      aadharNumber: '123456789014',
      address: '888 Pine Street, Legal City',
      state: 'Legal State',
      district: 'Legal District'
    },
    case: {
      courtType: 'Family Court',
      caseType: 'Family',
      causeOfAction: 'Divorce',
      dateOfAction: new Date('2024-03-01'),
      subject: 'Divorce proceedings with child custody',
      valuation: '$100,000',
      causeAgainstWhom: 'Ajay Deshmukh',
      actDetails: 'Irreconcilable differences',
      sectionDetails: 'Section 13 of Hindu Marriage Act',
      relief: 'Divorce decree and child custody'
    },
    status: 'approved',
    filingDate: new Date('2024-03-10'),
    caseNumber: 'FAMILY-2024-003'
  },
  {
    litigant: {
      name: 'Infosoft Pvt. Ltd. (Representative)',
      mobileNumber: '+1-555-304-0004',
      aadharNumber: '123456789015',
      address: '999 Business Ave, Legal City',
      state: 'Legal State',
      district: 'Legal District'
    },
    case: {
      courtType: 'Commercial Court',
      caseType: 'Commercial',
      causeOfAction: 'Contract Breach',
      dateOfAction: new Date('2023-12-15'),
      subject: 'Software licensing contract dispute',
      valuation: '$500,000',
      causeAgainstWhom: 'DataSys Technologies Pvt. Ltd.',
      actDetails: 'Breach of software licensing agreement',
      sectionDetails: 'Section 73 of Indian Contract Act',
      relief: 'Damages and specific performance'
    },
    status: 'approved',
    filingDate: new Date('2024-01-05'),
    caseNumber: 'COMMERCIAL-2024-004'
  },
  {
    litigant: {
      name: 'Surya Green Energy (Representative)',
      mobileNumber: '+1-555-305-0005',
      aadharNumber: '123456789016',
      address: '111 Solar Street, Legal City',
      state: 'Legal State',
      district: 'Legal District'
    },
    case: {
      courtType: 'District Court',
      caseType: 'Civil',
      causeOfAction: 'Administrative Action',
      dateOfAction: new Date('2024-03-15'),
      subject: 'Zoning permit dispute for solar farm construction',
      valuation: '$2,000,000',
      causeAgainstWhom: 'Pune Municipal Corporation',
      actDetails: 'Unlawful denial of zoning permit',
      sectionDetails: 'Administrative Law provisions',
      relief: 'Mandamus for permit approval'
    },
    status: 'pending',
    filingDate: new Date('2024-03-20'),
    caseNumber: 'CIVIL-2024-005'
  }
];

const demoMeetings = [
  {
    title: 'Ram vs. Shinde Constructions - Settlement Conference',
    caseNumber: 'CIVIL-2024-001',
    scheduledAt: new Date('2024-12-15T10:00:00Z'),
    startTime: '10:00 AM',
    duration: '90 minutes',
    participants: {
      judge: 'suresh.judge@legalease.test',
      lawyers: ['arjun.lawyer@legalease.test', 'karan.lawyer@legalease.test'],
      litigants: ['ram.litigant@legalease.test', 'shyam.litigant@legalease.test']
    },
    meetingLink: 'meeting-civil-001-settlement',
    status: 'scheduled'
  },
  {
    title: 'State vs. Verma - Arraignment',
    caseNumber: 'CRIMINAL-2024-002',
    scheduledAt: new Date('2024-12-10T14:00:00Z'),
    startTime: '2:00 PM',
    duration: '45 minutes',
    participants: {
      judge: 'suresh.judge@legalease.test',
      lawyers: ['karan.lawyer@legalease.test'],
      litigants: ['shyam.litigant@legalease.test']
    },
    meetingLink: 'meeting-criminal-002-arraignment',
    status: 'scheduled'
  },
  {
    title: 'Deshmukh vs. Deshmukh - Mediation Session',
    caseNumber: 'FAMILY-2024-003',
    scheduledAt: new Date('2024-12-20T09:00:00Z'),
    startTime: '9:00 AM',
    duration: '120 minutes',
    participants: {
      judge: 'mahesh.judge@legalease.test',
      lawyers: ['arjun.lawyer@legalease.test', 'karan.lawyer@legalease.test'],
      litigants: ['ram.litigant@legalease.test', 'shyam.litigant@legalease.test']
    },
    meetingLink: 'meeting-family-003-mediation',
    status: 'scheduled'
  }
];

async function seedDatabase() {
  try {
    console.log('🌱 Starting database seeding...');
    
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    console.log('🧹 Clearing existing data...');
    await User.deleteMany({});
    await EFiledCase.deleteMany({});
    await Meeting.deleteMany({});

    // Create users
    console.log('👥 Creating demo users...');
    const createdUsers = [];
    for (const userData of demoUsers) {
      // Demo accounts are pre-approved so they can log in straight away
      const user = new User({
        ...userData,
        status: 'active'
      });
      await user.save();
      createdUsers.push(user);
      console.log(`   ✅ Created ${user.role}: ${user.fullName}`);
    }

    // Create cases
    console.log('📁 Creating demo cases...');
    const createdCases = [];
    const byEmail = Object.fromEntries(createdUsers.map((u) => [u.email, u]));
    const lawyers = [byEmail['arjun.lawyer@legalease.test'], byEmail['karan.lawyer@legalease.test']];
    const litigants = [byEmail['ram.litigant@legalease.test'], byEmail['shyam.litigant@legalease.test']];
    const judge = byEmail['suresh.judge@legalease.test'];
    for (const [i, caseData] of demoCases.entries()) {
      // Link each demo case to real accounts so the role-based access rules have something to show.
      // Pending cases are left without a judge so they appear in the admin's assignment queue.
      const lawyer = lawyers[i % lawyers.length];
      const efiledCase = new EFiledCase({
        ...caseData,
        category: categoryFromLabel(caseData.case.caseType),
        filedBy: lawyer._id,
        assignedLawyer: lawyer._id,
        litigantUser: litigants[i % litigants.length]._id,
        ...(caseData.status !== 'pending' && { assignedJudge: judge._id })
      });
      await efiledCase.save();
      createdCases.push(efiledCase);
      console.log(`   ✅ Created case: ${efiledCase.caseNumber}`);
    }

    // Create meetings
    console.log('📅 Creating demo meetings...');
    const caseByNumber = Object.fromEntries(createdCases.map((c) => [c.caseNumber, c]));
    for (const [i, meetingData] of demoMeetings.entries()) {
      const { participants, duration, meetingLink, ...rest } = meetingData;
      const linkedCase = caseByNumber[meetingData.caseNumber];
      if (!linkedCase) {
        console.log(`   ⚠️  Skipped meeting "${meetingData.title}": no case ${meetingData.caseNumber}`);
        continue;
      }
      // Demo hearings are placed in the coming days so they show up as "upcoming"
      const scheduledAt = new Date();
      scheduledAt.setDate(scheduledAt.getDate() + i + 1);
      scheduledAt.setHours(10 + i, 0, 0, 0);
      const emails = [participants.judge, ...participants.lawyers, ...participants.litigants];
      const meeting = new Meeting({
        ...rest,
        case: linkedCase._id,
        scheduledAt,
        durationMinutes: parseInt(duration, 10) || 60,
        participants: emails.map((e) => byEmail[e]?._id).filter(Boolean)
      });
      await meeting.save();
      console.log(`   ✅ Created meeting: ${meeting.title}`);
    }

    console.log('\n🎉 Database seeding completed successfully!');
    console.log('\n📊 Summary:');
    console.log(`   Users created: ${createdUsers.length}`);
    console.log(`   Cases created: ${createdCases.length}`);
    console.log(`   Meetings created: ${demoMeetings.length}`);

    console.log('\n🔑 Demo Login Credentials:');
    console.log('   Judge: suresh.judge@legalease.test / demo123');
    console.log('   Lawyer: arjun.lawyer@legalease.test / demo123');
    console.log('   Litigant: ram.litigant@legalease.test / demo123');
    console.log('   Admin: amit.admin@legalease.test / demo123');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
}

// Run the seeding function
seedDatabase();