"use client";
import React from 'react'
import styles from './RulesAndRegulations.module.css'

function RulesAndRegulations() {
    return (
        <div className={styles.mainContainer}>
          <h1>Rules and Regulations</h1>
          <h2>For Online Students:</h2>
          <ol>
            <li>Only one student is allowed for each admission. If any student tries to share the class id/password with any un-admitted student, his/her admission will be immediately terminated.</li>
            <li>Students must attend the classes mindfully and maintain minimum decency. Any indecent activity or approach will be considered as a cybercrime under ICT Act Bangladesh and the student’s resident country.</li>
            <li>Internet connection and use of the device is the student’s responsibility. We would recommend a stable internet connection and a laptop/tab for receiving better service.</li>
            <li>Any misuse/distribution of our materials to another person may be subject to copyright.</li>
            <li>Students are strongly recommended to sincerely pursue studies and maintain the overall academic standards of the institute.</li>
            <li>Students are required to attend classes on time and with due sincerity. Teachers and Authority reserve the right to take any necessary step to maintain/restore the overall discipline in the classroom and institute premises.</li>
            <li>Authority reserves the right to send a report(s) to parents/guardians on students’ class attendance/performance and/or test scores upon request.</li>
            <li>Admission is irrevocable and non-transferable under any circumstance.</li>
            <li>Students are encouraged to attend classes of the batch the student has registered in. The right to attend classes is limited to and bound by the number of classes of the program.</li>
            <li>Batch change is not allowed. So, please take the time to decide on your desired batch.</li>
          </ol>
    
          <h2>For Campus/Offline Students:</h2>
          <ol>
            <li>Students are strongly recommended to sincerely pursue studies and maintain the overall academic standards of the institute.</li>
            <li>Students are required to attend classes on time and with due sincerity. Teachers and authorities reserve the right to take any necessary step to maintain/restore the overall discipline in classrooms and institute premises.</li>
            <li>Authority reserves the right to send the report(s) to parents/guardians on students’ class attendance/performance and/or test scores upon request.</li>
            <li>Admission is irrevocable and non-transferable under any circumstance.</li>
            <li>Students are encouraged to attend classes of the batch the student has registered in. The right to attend classes is limited to and bound by the number of classes of the program.</li>
            <li>Batch/Branch change is not allowed. So, please take the time to decide on your desired batch and branch.</li>
            <li>I hereby give consent to send my course-related information to my guardian.</li>
          </ol>
    
          <h3>Note:</h3>
          <p>
            We are committed to providing an inclusive learning environment. However, at present, our services may not fully accommodate certain physical and mental disabilities. If you have specific accessibility needs due to a disability, we encourage you to inform us prior to enrollment. This will enable us to assess whether we are best-suited to effectively meet your requirements.
          </p>
    
          <h1>বিধিবিধান</h1>
          <h2>অনলাইন ছাত্রদের জন্য:</h2>
          <ol>
            <li>প্রতিটি ভর্তির জন্য শুধুমাত্র একজন শিক্ষার্থী অনুমোদিত। কোনো শিক্ষার্থী যদি ভর্তি না হওয়া কোনো শিক্ষার্থীর সাথে ক্লাসের আইডি/পাসওয়ার্ড শেয়ার করার চেষ্টা করে, তাহলে তার ভর্তি অবিলম্বে বাতিল করা হবে।</li>
            <li>ছাত্রদের অবশ্যই মনোযোগ সহকারে ক্লাসে উপস্থিত থাকতে হবে এবং ন্যূনতম শালীনতা বজায় রাখতে হবে। যেকোনো অশালীন কার্যকলাপ বা পদ্ধতি আইসিটি আইন বাংলাদেশ এবং শিক্ষার্থীর আবাসিক দেশে সাইবার ক্রাইম হিসেবে বিবেচিত হবে।</li>
            <li>ইন্টারনেট সংযোগ এবং ডিভাইসের ব্যবহার শিক্ষার্থীর দায়িত্ব। আরও ভাল পরিষেবা পাওয়ার জন্য আমরা একটি স্থিতিশীল ইন্টারনেট সংযোগ এবং একটি ল্যাপটপ/ট্যাব ব্যবহারের সুপারিশ করি।</li>
            <li>অন্য ব্যক্তির কাছে আমাদের সামগ্রীর কোনো অপব্যবহার/বন্টন কপিরাইট সাপেক্ষে হতে পারে।</li>
            <li>শিক্ষার্থীদের মনোযোগ সহকারে অধ্যয়ন চালিয়ে যাওয়ার এবং প্রতিষ্ঠানের সামগ্রিক একাডেমিক মান বজায় রাখার জন্য দৃঢ়ভাবে সুপারিশ করা হলো।</li>
            <li>শিক্ষার্থীদের যথাসময়ে এবং যথাযথ আন্তরিকতার সাথে ক্লাসে উপস্থিত হতে হবে। শিক্ষক এবং কর্তৃপক্ষ শ্রেণীকক্ষ এবং প্রতিষ্ঠান প্রাঙ্গনে সামগ্রিক শৃঙ্খলা বজায় রাখা/পুনরুদ্ধার করার জন্য প্রয়োজনীয় পদক্ষেপ নেওয়ার অধিকার সংরক্ষণ করে।</li>
            <li>কর্তৃপক্ষ অনুরোধের ভিত্তিতে শিক্ষার্থীদের ক্লাসে উপস্থিতি/কর্মক্ষমতা এবং/অথবা পরীক্ষার স্কোরের উপর পিতামাতা/অভিভাবকদের কাছে প্রতিবেদন পাঠানোর অধিকার সংরক্ষণ করে।</li>
            <li>কোন অবস্থাতেই ভর্তি প্রত্যাহার বা হস্তান্তর করা যাবে না।</li>
            <li>শিক্ষার্থীরা যে ব্যাচে নিবন্ধন করেছে সেই ব্যাচের ক্লাসে যোগ দিতে উৎসাহিত করা হয়। ক্লাসে যোগ দেওয়ার অধিকার প্রোগ্রাম ক্লাসের সংখ্যার মধ্যে সীমাবদ্ধ।</li>
            <li>ব্যাচ পরিবর্তন অনুমোদিত নয়। সুতরাং, আপনার পছন্দসই ব্যাচ সম্পর্কে সিদ্ধান্ত নিতে সময় নিন।</li>
          </ol>
    
          <h2>ক্যাম্পাস/অফলাইন শিক্ষার্থীদের জন্য:</h2>
          <ol>
            <li>শিক্ষার্থীদেরকে আন্তরিকভাবে অধ্যয়ন চালিয়ে যাওয়ার এবং প্রতিষ্ঠানের সামগ্রিক একাডেমিক মান বজায় রাখার জন্য দৃঢ়ভাবে সুপারিশ করা হয়।</li>
            <li>শিক্ষার্থীদের যথাসময়ে এবং যথাযথ আন্তরিকতার সাথে ক্লাসে উপস্থিত হতে হবে। শিক্ষক এবং কর্তৃপক্ষ শ্রেণীকক্ষ এবং প্রতিষ্ঠান প্রাঙ্গনে সামগ্রিক শৃঙ্খলা বজায় রাখা / পুনরুদ্ধার করার জন্য প্রয়োজনীয় পদক্ষেপ নেওয়ার অধিকার সংরক্ষণ করে।</li>
            <li>কর্তৃপক্ষ অনুরোধের ভিত্তিতে শিক্ষার্থীদের ক্লাসে উপস্থিতি/কর্মক্ষমতা এবং/অথবা পরীক্ষার স্কোরের উপর পিতামাতা/অভিভাবকদের কাছে প্রতিবেদন পাঠানোর অধিকার সংরক্ষণ করে।</li>
            <li>কোন অবস্থাতেই ভর্তি প্রত্যাহার বা হস্তান্তর করা যাবে না।</li>
            <li>শিক্ষার্থীরা যে ব্যাচে নিবন্ধন করেছে সেই ব্যাচের ক্লাসে যোগ দিতে উৎসাহিত করা হয়। ক্লাসে যোগ দেওয়ার অধিকার প্রোগ্রাম ক্লাসের সংখ্যার মধ্যে সীমাবদ্ধ।</li>
            <li>ব্যাচ /শাখা পরিবর্তন অনুমোদিত নয়। সুতরাং, আপনার পছন্দসই ব্যাচ এবং শাখার বিষয়ে সিদ্ধান্ত নিতে দয়া করে সময় নিন।</li>
            <li>আমি এই মর্মে আমার অভিভাবকের নিকট আমার কোর্স-সম্পর্কিত তথ্য পাঠাতে সম্মতি দিচ্ছি।</li>
          </ol>
    
          <h3>***Inclusive Learning Environment:</h3>
          <p>We are committed to creating an inclusive learning environment, but currently, we may not be able to accommodate all physical and mental disabilities. If you have any specific needs, please inform us prior to enrollment so we can assess and meet your needs effectively.</p>
        </div>
      );
    }
export default RulesAndRegulations