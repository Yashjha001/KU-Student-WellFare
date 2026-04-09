import { createClient } from '@supabase/supabase-js';

// Setup your supabase credentials here or via environment variables
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'YOUR_SUPABASE_URL';
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || 'YOUR_SUPABASE_ANON_KEY';
const supabase = createClient(supabaseUrl, supabaseKey);

const studentHash = "$2a$10$wK/p3m5c03E6p/1Qp0b3i.wKZ8R.T2gJmG4/n2o2Q6.h.5c03E6p"; // Student@123
const adminHash = "$2a$10$xX1q3L5c03E6p/1Qp0b3i.xKZ8R.T2gJmG4/n2o2Q6.h.5c03E6p"; // Admin@123

async function seed() {
  const users = [
    { id: '5b50045e-d472-47da-aad2-862760efacf5', college_id: 'KU2402U001', full_name: 'Aarav Shah', email: 'ku2402u001fake@karnavatiuniversity.edu.in', role: 'student', department: null, is_verified: true, password_hash: studentHash },
    { id: '2bdd333d-db0d-463f-8198-9acf88c1352f', college_id: 'KU2403U002', full_name: 'Priya Patel', email: 'ku2403u002fake@karnavatiuniversity.edu.in', role: 'student', department: null, is_verified: true, password_hash: studentHash },
    { id: '0e59548d-d598-4491-8436-2dd98c2f1d68', college_id: 'KU2404U003', full_name: 'Rohan Mehta', email: 'ku2404u003fake@karnavatiuniversity.edu.in', role: 'student', department: null, is_verified: true, password_hash: studentHash },
    { id: '23fe9fe1-806b-4d85-b547-0516d92b25d7', college_id: 'KU2301U004', full_name: 'Ananya Desai', email: 'ku2301u004fake@karnavatiuniversity.edu.in', role: 'student', department: null, is_verified: true, password_hash: studentHash },
    { id: 'd3675887-6ac9-4e33-a49f-3bd3272744c3', college_id: 'KU2302U005', full_name: 'Arjun Joshi', email: 'ku2302u005fake@karnavatiuniversity.edu.in', role: 'student', department: null, is_verified: true, password_hash: studentHash },
    { id: 'b7e4fc1d-8e10-4357-b8f6-d5127cd39358', college_id: 'KU2401U006', full_name: 'Ishaan Sharma', email: 'ku2401u006fake@karnavatiuniversity.edu.in', role: 'student', department: null, is_verified: true, password_hash: studentHash },
    { id: '87f46807-08ed-432f-a627-11ee1f36879f', college_id: 'KU2402U007', full_name: 'Aditi Verma', email: 'ku2402u007fake@karnavatiuniversity.edu.in', role: 'student', department: null, is_verified: true, password_hash: studentHash },
    { id: '58b3f7c8-b8d1-44c1-8502-a407e764c45e', college_id: 'KU2403U008', full_name: 'Kabir Singh', email: 'ku2403u008fake@karnavatiuniversity.edu.in', role: 'student', department: null, is_verified: true, password_hash: studentHash },
    { id: '7192d079-512d-4fd0-8fa4-57858a3dce93', college_id: 'KU2404U009', full_name: 'Neha Gupta', email: 'ku2404u009fake@karnavatiuniversity.edu.in', role: 'student', department: null, is_verified: true, password_hash: studentHash },
    { id: 'a105a0fa-7dc9-4238-baa4-9e75cc2787bc', college_id: 'KU2301U010', full_name: 'Vihaan Reddy', email: 'ku2301u010fake@karnavatiuniversity.edu.in', role: 'student', department: null, is_verified: true, password_hash: studentHash },
    { id: '91751142-caba-4ac7-8043-dcec5751dc7f', college_id: 'KU2302U011', full_name: 'Kavya Iyer', email: 'ku2302u011fake@karnavatiuniversity.edu.in', role: 'student', department: null, is_verified: true, password_hash: studentHash },
    { id: 'c089362c-6595-4661-9b29-c46b550e2e86', college_id: 'KU2401U012', full_name: 'Ayaan Nair', email: 'ku2401u012fake@karnavatiuniversity.edu.in', role: 'student', department: null, is_verified: true, password_hash: studentHash },
    { id: 'ef081a34-7aaf-4810-a70a-cf0e8a4a2381', college_id: 'KU2402U013', full_name: 'Diya Menon', email: 'ku2402u013fake@karnavatiuniversity.edu.in', role: 'student', department: null, is_verified: true, password_hash: studentHash },
    { id: '084d335d-26d7-41f0-ba31-57b147356739', college_id: 'KU2403U014', full_name: 'Krishna Rao', email: 'ku2403u014fake@karnavatiuniversity.edu.in', role: 'student', department: null, is_verified: true, password_hash: studentHash },
    { id: '1d704bf9-d3a9-408f-a4f8-4e028b12b7b1', college_id: 'KU2404U015', full_name: 'Sanya Chawla', email: 'ku2404u015fake@karnavatiuniversity.edu.in', role: 'student', department: null, is_verified: true, password_hash: studentHash },
    { id: 'a1e320f4-c27d-4632-bce8-2932853b6a83', college_id: 'KU2301U016', full_name: 'Dhruv Kapoor', email: 'ku2301u016fake@karnavatiuniversity.edu.in', role: 'student', department: null, is_verified: true, password_hash: studentHash },
    { id: '41ee4cfd-1a53-46e3-b636-8401cbf06d2a', college_id: 'KU2302U017', full_name: 'Riya Bhatia', email: 'ku2302u017fake@karnavatiuniversity.edu.in', role: 'student', department: null, is_verified: true, password_hash: studentHash },
    { id: '93c70871-5042-4b2c-b197-6c7cd3b69f05', college_id: 'KU2401U018', full_name: 'Atharv Choudhury', email: 'ku2401u018fake@karnavatiuniversity.edu.in', role: 'student', department: null, is_verified: true, password_hash: studentHash },
    { id: '58cc6bc4-6729-47e5-b17b-966f47b9f5d7', college_id: 'KU2402U019', full_name: 'Navya Mishra', email: 'ku2402u019fake@karnavatiuniversity.edu.in', role: 'student', department: null, is_verified: true, password_hash: studentHash },
    { id: '1db7d438-02da-41c5-8686-16ff3913cdab', college_id: 'KU2403U020', full_name: 'Aarush Tiwari', email: 'ku2403u020fake@karnavatiuniversity.edu.in', role: 'student', department: null, is_verified: true, password_hash: studentHash },
    { id: 'f5c74005-0762-4969-88ba-9c2e27804587', college_id: 'KU2404U021', full_name: 'Meera Pillai', email: 'ku2404u021fake@karnavatiuniversity.edu.in', role: 'student', department: null, is_verified: true, password_hash: studentHash },
    { id: 'bbc60a0e-daf3-4ba5-80aa-1a0992a45401', college_id: 'KU2301U022', full_name: 'Vivaan Das', email: 'ku2301u022fake@karnavatiuniversity.edu.in', role: 'student', department: null, is_verified: true, password_hash: studentHash },
    { id: '152af1bf-fbb9-4da0-9e01-4b5061d334f9', college_id: 'KU2302U023', full_name: 'Kiara Sen', email: 'ku2302u023fake@karnavatiuniversity.edu.in', role: 'student', department: null, is_verified: true, password_hash: studentHash },
    { id: '0a6b80ea-953d-412d-bb72-d609a86bebbc', college_id: 'KU2401U024', full_name: 'Reyansh Kumar', email: 'ku2401u024fake@karnavatiuniversity.edu.in', role: 'student', department: null, is_verified: true, password_hash: studentHash },
    { id: '994b1409-cb82-4d3c-b46c-ffcd0c6e3858', college_id: 'KU2402U025', full_name: 'Myra Bose', email: 'ku2402u025fake@karnavatiuniversity.edu.in', role: 'student', department: null, is_verified: true, password_hash: studentHash },
    { id: '2d3f8ad8-7313-4096-a276-cae2afe85b8f', college_id: 'KU2403U026', full_name: 'Shaurya Yadav', email: 'ku2403u026fake@karnavatiuniversity.edu.in', role: 'student', department: null, is_verified: true, password_hash: studentHash },
    { id: '70c6a720-410e-4aa7-8f7f-faaa1c4a5384', college_id: 'KU2404U027', full_name: 'Sara Malik', email: 'ku2404u027fake@karnavatiuniversity.edu.in', role: 'student', department: null, is_verified: true, password_hash: studentHash },
    { id: 'fa723dcf-c73b-4adb-acb5-7e3861587eeb', college_id: 'KU2301U028', full_name: 'Aryan Rajput', email: 'ku2301u028fake@karnavatiuniversity.edu.in', role: 'student', department: null, is_verified: true, password_hash: studentHash },
    { id: 'ae204019-68e0-4e6d-a2b4-21082d1f28d5', college_id: 'KU2302U029', full_name: 'Tara Saxena', email: 'ku2302u029fake@karnavatiuniversity.edu.in', role: 'student', department: null, is_verified: true, password_hash: studentHash },
    { id: 'e07a0085-b69c-410e-abcf-2d2228427ffb', college_id: 'KU2401U030', full_name: 'Kian Jain', email: 'ku2401u030fake@karnavatiuniversity.edu.in', role: 'student', department: null, is_verified: true, password_hash: studentHash },
    { id: '45d2b621-20bd-4db2-b629-3545f55550a3', college_id: 'KU2402U031', full_name: 'Avni Agarwal', email: 'ku2402u031fake@karnavatiuniversity.edu.in', role: 'student', department: null, is_verified: true, password_hash: studentHash },
    { id: '82ff031a-f3c1-427c-b8fb-794e8145e70b', college_id: 'KU2403U032', full_name: 'Darsh Bansal', email: 'ku2403u032fake@karnavatiuniversity.edu.in', role: 'student', department: null, is_verified: true, password_hash: studentHash },
    { id: '5a59d905-2639-4618-bac3-df04353efad6', college_id: 'KU2404U033', full_name: 'Isha Khurana', email: 'ku2404u033fake@karnavatiuniversity.edu.in', role: 'student', department: null, is_verified: true, password_hash: studentHash },
    { id: '8b640900-f4c4-4e33-9937-7f199d39c0ce', college_id: 'KU2301U034', full_name: 'Zayn Khan', email: 'ku2301u034fake@karnavatiuniversity.edu.in', role: 'student', department: null, is_verified: true, password_hash: studentHash },
    { id: '2ff56368-7a32-451a-bd5f-95103c47b6e8', college_id: 'KU2302U035', full_name: 'Zara Shaikh', email: 'ku2302u035fake@karnavatiuniversity.edu.in', role: 'student', department: null, is_verified: true, password_hash: studentHash },
    { id: '9e0d5a9b-3dec-4db3-9f60-493a35e5b6ab', college_id: 'KU2401U036', full_name: 'Yuvan Thakur', email: 'ku2401u036fake@karnavatiuniversity.edu.in', role: 'student', department: null, is_verified: true, password_hash: studentHash },
    { id: 'a673037e-deb5-4f44-b55d-35a3222e62c6', college_id: 'KU2402U037', full_name: 'Anya Ahuja', email: 'ku2402u037fake@karnavatiuniversity.edu.in', role: 'student', department: null, is_verified: true, password_hash: studentHash },
    { id: '2552cb74-b75b-4562-9d54-1f6cab5cac15', college_id: 'KU2403U038', full_name: 'Ojas Kulkarni', email: 'ku2403u038fake@karnavatiuniversity.edu.in', role: 'student', department: null, is_verified: true, password_hash: studentHash },
    { id: '13460508-52eb-4a82-aadd-3edff6284462', college_id: 'KU2404U039', full_name: 'Sia Bhatt', email: 'ku2404u039fake@karnavatiuniversity.edu.in', role: 'student', department: null, is_verified: true, password_hash: studentHash },
    { id: '6b58dce7-7083-415c-8e30-d6aa3c09aacd', college_id: 'KU2301U040', full_name: 'Pranav Deshpande', email: 'ku2301u040fake@karnavatiuniversity.edu.in', role: 'student', department: null, is_verified: true, password_hash: studentHash },
    { id: '44a30292-5e1b-4ce9-a0c3-4de13121832c', college_id: 'KU2302U041', full_name: 'Tanvi Rane', email: 'ku2302u041fake@karnavatiuniversity.edu.in', role: 'student', department: null, is_verified: true, password_hash: studentHash },
    { id: '918183ce-3b2c-47d2-9814-652192e9bb95', college_id: 'KU2401U042', full_name: 'Rudra Joshi', email: 'ku2401u042fake@karnavatiuniversity.edu.in', role: 'student', department: null, is_verified: true, password_hash: studentHash },
    { id: '69f85a8e-08b6-4b7f-a245-9d77b5b0fe79', college_id: 'KU2402U043', full_name: 'Kriti Mehta', email: 'ku2402u043fake@karnavatiuniversity.edu.in', role: 'student', department: null, is_verified: true, password_hash: studentHash },
    { id: '28c014d6-37b5-4c2f-90d2-89e713ddf125', college_id: 'KU2403U044', full_name: 'Samar Patel', email: 'ku2403u044fake@karnavatiuniversity.edu.in', role: 'student', department: null, is_verified: true, password_hash: studentHash },
    { id: 'ba352e10-1916-431d-b3f9-97f44601edae', college_id: 'KU2404U045', full_name: 'Roshni Shah', email: 'ku2404u045fake@karnavatiuniversity.edu.in', role: 'student', department: null, is_verified: true, password_hash: studentHash },
    { id: 'c9bb1c7e-0e7b-4d30-84c1-a19c52322e3f', college_id: 'KU2301U046', full_name: 'Dev Sharma', email: 'ku2301u046fake@karnavatiuniversity.edu.in', role: 'student', department: null, is_verified: true, password_hash: studentHash },
    { id: '5181ad9d-cc2f-4016-b919-aca3902b4e37', college_id: 'KU2302U047', full_name: 'Nisha Verma', email: 'ku2302u047fake@karnavatiuniversity.edu.in', role: 'student', department: null, is_verified: true, password_hash: studentHash },
    { id: '9bc3083b-4f70-4ca2-9976-23dfe170f857', college_id: 'KU2401U048', full_name: 'Shiv Singh', email: 'ku2401u048fake@karnavatiuniversity.edu.in', role: 'student', department: null, is_verified: true, password_hash: studentHash },
    { id: 'c358d953-6900-469c-b575-e9c4d316b28b', college_id: 'KU2402U049', full_name: 'Anushka Gupta', email: 'ku2402u049fake@karnavatiuniversity.edu.in', role: 'student', department: null, is_verified: true, password_hash: studentHash },
    { id: 'ec7f0597-4b6e-4c70-82cc-b19e81dfe8d7', college_id: 'KU2403U050', full_name: 'Neil Reddy', email: 'ku2403u050fake@karnavatiuniversity.edu.in', role: 'student', department: null, is_verified: true, password_hash: studentHash },
    { id: '7f56c0c2-7149-4c9e-af99-0d44736e492c', college_id: 'KUSTAFF001', full_name: 'Rajesh Kumar', email: 'rajesh.kumar@karnavatiuniversity.edu.in', role: 'admin', department: 'Hostel Issues', is_verified: true, password_hash: adminHash },
    { id: '3702b47c-0466-4bf3-b0f9-c062aaf19e84', college_id: 'KUSTAFF002', full_name: 'Meena Sharma', email: 'meena.sharma@karnavatiuniversity.edu.in', role: 'admin', department: 'Classroom & Infrastructure Issues', is_verified: true, password_hash: adminHash },
    { id: 'a65f4b34-19f8-4126-9ec0-c21af9be48fa', college_id: 'KUSTAFF003', full_name: 'Vikram Patel', email: 'vikram.patel@karnavatiuniversity.edu.in', role: 'admin', department: 'Parking Issues', is_verified: true, password_hash: adminHash },
    { id: '498d897f-7d5a-4161-b2dc-9fe9d859504c', college_id: 'KUSTAFF004', full_name: 'Sunita Verma', email: 'sunita.verma@karnavatiuniversity.edu.in', role: 'admin', department: 'Transportation Issues', is_verified: true, password_hash: adminHash },
    { id: 'ef5fef6c-eab9-49fe-8f43-99d6b6f9564d', college_id: 'KUSTAFF005', full_name: 'Amit Nair', email: 'amit.nair@karnavatiuniversity.edu.in', role: 'admin', department: 'Harassment / Ragging / Safety Issues', is_verified: true, password_hash: adminHash },
    { id: '4af2f6e9-2886-4b28-9736-aeb885f616d9', college_id: 'KUSTAFF006', full_name: 'Kavita Singh', email: 'kavita.singh@karnavatiuniversity.edu.in', role: 'admin', department: 'General / Other Issues', is_verified: true, password_hash: adminHash },
    { id: 'cdc1a279-306d-4236-aa0e-3530991f3813', college_id: 'KUSTAFF007', full_name: 'Deepak Rao', email: 'deepak.rao@karnavatiuniversity.edu.in', role: 'admin', department: 'Hostel Issues', is_verified: true, password_hash: adminHash },
    { id: '1d69be9a-82bf-4d18-85d0-e2186b47536b', college_id: 'KUSTAFF008', full_name: 'Pooja Iyer', email: 'pooja.iyer@karnavatiuniversity.edu.in', role: 'admin', department: 'Classroom & Infrastructure Issues', is_verified: true, password_hash: adminHash },
  ];

  console.log('Inserting seed data...');
  for (const user of users) {
    const { error } = await supabase
      .from('users')
      .upsert(user, { onConflict: 'college_id' });

    if (error) {
      console.error(`Error inserting ${user.college_id}:`, error.message);
    } else {
      console.log(`Successfully seeded ${user.college_id}`);
    }
  }
  console.log('Seed process completed.');
}

seed().catch(console.error);
