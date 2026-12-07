export const practice = {
  name: 'Oxford Dental Centre',
  address: '162 Banbury Road, Oxford, OX2 7BT, United Kingdom',
  phone: '+44 1865 493372',
  emergencyPhone: '+44 7985 716665',
  email: 'info@oxforddentalcentre.co.uk',
  openingHours: 'Monday–Friday, 09:00–17:00',
  weekendHours: 'Saturday and Sunday: Closed',
}

export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(practice.address)}`
export const gdcRegisterUrl = 'https://olr.gdc-uk.org/SearchRegister'

// Service names follow the navigation shown on the original Oxford Dental Centre website.
// Descriptions below are newly written patient information, not quotations from the practice.
export const services = [
  { title: 'Dental Emergencies', path: '/dental-emergencies', desc: 'Guidance on getting in touch when you have sudden dental pain, damage or swelling.', image: '/images/service-dental-emergencies.jpg' },
  { title: 'General Dentistry', path: '/general-dentistry', desc: 'Routine and restorative dental care to help you look after your teeth and gums.', image: '/images/service-general-dentistry.jpg' },
  { title: 'Cosmetic Treatments', path: '/cosmetic-treatments', desc: 'Discuss options to improve the appearance of your smile with a dental professional.', image: '/images/service-cosmetic-treatments.jpg' },
  { title: 'Dentures', path: '/dentures', desc: 'Explore removable tooth-replacement options and how fit and comfort are assessed.', image: '/images/service-dentures.jpg' },
  { title: 'Dental Crowns', path: '/dental-crowns', desc: 'Learn how a crown may help restore and protect a weakened or damaged tooth.', image: '/images/service-dental-crowns.jpg' },
  { title: 'Dental Bridges', path: '/dental-bridges', desc: 'Information about fixed options that can replace one or more missing teeth.', image: '/images/service-dental-bridges.jpg' },
  { title: 'Oral Hygiene & Bad Breath', path: '/oral-hygiene-bad-breath', desc: 'Practical advice about daily oral care, gum health and persistent bad breath.', image: '/images/service-oral-hygiene.jpg' },
  { title: 'Root Canal Treatment', path: '/root-canal-treatment', desc: 'Understand why root canal treatment may be recommended and what assessment involves.', image: '/images/service-root-canal.jpg' },
  { title: 'Orthodontic Treatment', path: '/orthodontic-treatment', desc: 'Discuss options for improving tooth alignment and your bite.', image: '/images/service-orthodontic.jpg' },
  { title: 'Dental Implants', path: '/dental-implants', desc: 'Explore implant consultations as one possible option for replacing missing teeth.', image: '/images/service-dental-implants.jpg' },
  { title: 'Oral & Teeth Extractions', path: '/oral-teeth-extractions', desc: 'Information about dental assessments when a tooth may need to be removed.', image: '/images/service-extractions.jpg' },
  { title: 'Wisdom Teeth Removal', path: '/wisdom-teeth-removal', desc: 'Learn about wisdom tooth assessment, possible removal and aftercare discussions.', image: '/images/service-wisdom-teeth.jpg' },
  { title: 'Nervous Patients Welcome', path: '/nervous-patients', desc: 'Find out how to talk to the practice about dental anxiety and your concerns.', image: '/images/service-nervous-patients.jpg' },
  // These treatments are also mentioned on the practice homepage and remain directly accessible.
  { title: 'Teeth Whitening', path: '/teeth-whitening', desc: 'Discuss professional whitening options and whether they are suitable for your teeth.', image: '/images/service-teeth-whitening.jpg' },
  { title: 'Composite Bonding', path: '/composite-bonding', desc: 'Explore tooth-coloured composite bonding for selected cosmetic concerns.', image: '/images/service-composite-bonding.jpg' },
]

const servicePages = {
  '/dental-emergencies': {
    title: 'Dental Emergencies in Oxford', intro: 'Dental emergency advice and appointments',
    body: 'A sudden toothache, broken tooth or swelling can be worrying. Contact the practice as soon as possible to explain your symptoms and ask about the next available assessment. If you have difficulty breathing or swallowing, or rapidly spreading facial or neck swelling, seek emergency medical help immediately.',
    sections: [['When to contact a dentist', 'Contact a dental practice promptly for severe or persistent toothache, a broken or knocked-out tooth, swelling, bleeding that will not stop, or signs of infection. Explain when the problem started and whether you have pain, swelling or fever.'], ['What to do while you wait', 'Avoid chewing on the affected area and keep the area clean. Do not place aspirin or other medication directly on a tooth or gum. Ask a pharmacist or healthcare professional about suitable pain relief for you.'], ['Contact the practice', `Call ${practice.phone} during practice hours. For urgent out-of-hours guidance, call the practice emergency number ${practice.emergencyPhone} and follow the instructions provided.`]]
  },
  '/general-dentistry': {
    title: 'General Dentistry in Oxford', intro: 'General dentistry to support a healthy smile',
    body: 'General dental care helps monitor your oral health, identify concerns and plan appropriate treatment. The practice website describes a range of care including routine check-ups and white fillings. Recommendations depend on an individual examination.',
    sections: [['Check-ups and prevention', 'A dental check-up gives your dentist an opportunity to assess your teeth, gums and overall oral health, discuss any concerns and explain whether further care is recommended.'], ['Tooth-coloured fillings', 'The practice website refers to white, tooth-coloured fillings. These can be used to restore teeth affected by decay or damage when the dentist considers them appropriate. Your dentist can explain the options, limitations and expected care.'], ['Your appointment', 'Your dentist will discuss your concerns, examine your mouth and explain the recommended treatment, alternatives and costs before you decide how to proceed.']]
  },
  '/cosmetic-treatments': {
    title: 'Cosmetic Dentistry in Oxford', intro: 'Cosmetic treatments for your smile',
    body: 'Cosmetic dentistry focuses on the appearance of teeth and the smile. Oxford Dental Centre’s homepage mentions cosmetic care, composite bonding and teeth whitening. A consultation can help you understand which options, if any, suit your oral health and goals.',
    sections: [['Discussing your goals', 'Tell your dentist what you would like to change, such as tooth colour, shape or visible damage. Your dentist can assess your teeth and gums and explain realistic outcomes.'], ['Possible treatment discussions', 'The practice website mentions composite bonding and teeth whitening. These are not suitable for everyone; your dentist should explain benefits, limitations, maintenance and alternatives before treatment.'], ['A considered decision', 'Ask about the expected process, fees, risks and how long results may last. You should have time to consider the information before choosing treatment.']]
  },
  '/dentures': {
    title: 'Dentures in Oxford', intro: 'Dentures and tooth replacement options',
    body: 'Dentures are removable appliances that may be used to replace missing teeth. The most suitable design depends on how many teeth are missing, the condition of the remaining teeth and your oral health.',
    sections: [['Types of dentures', 'Depending on your needs, a dentist may discuss full dentures or partial dentures. The design, materials and retention options are considered as part of an individual assessment.'], ['Getting used to dentures', 'New dentures can take time to feel familiar. Your dental team can advise on wearing, cleaning and care, and whether an adjustment appointment is needed.'], ['Ongoing care', 'Clean dentures as advised, remove them when instructed and attend dental reviews so the fit and health of your mouth can be checked.']]
  },
  '/dental-crowns': {
    title: 'Dental Crowns in Oxford', intro: 'Dental crowns to restore damaged teeth',
    body: 'A dental crown is a restoration that covers a tooth. A dentist may discuss a crown when a tooth is weakened, heavily restored or damaged. Whether it is suitable depends on an examination and the condition of the tooth.',
    sections: [['Why a crown may be considered', 'A crown may help protect and restore the shape and function of a tooth. Your dentist will explain why it is being considered and whether alternatives such as a filling or other restoration may be appropriate.'], ['Planning and fitting', 'The process may involve preparing the tooth, taking a scan or impression and fitting a custom-made restoration. Your dentist will explain the steps and timescale for your case.'], ['Care for a crown', 'Brush and clean between your teeth carefully and attend regular dental reviews. A crowned tooth and the surrounding gum still need ongoing care.']]
  },
  '/dental-bridges': {
    title: 'Dental Bridges in Oxford', intro: 'Dental bridges for missing teeth',
    body: 'A dental bridge is a fixed restoration that can replace a missing tooth or teeth by connecting an artificial tooth to supporting teeth or restorations. Suitability depends on the condition of the neighbouring teeth and your oral health.',
    sections: [['Assessment and options', 'Your dentist will assess the gap, bite and supporting teeth. They can explain whether a bridge, denture, implant or another option may be suitable.'], ['Treatment planning', 'Ask about the type of bridge proposed, the preparation required, expected lifespan, maintenance and costs. The plan should be tailored to your circumstances.'], ['Looking after a bridge', 'Careful brushing and cleaning beneath or around the bridge are important. Your dental team can show you suitable cleaning methods.']]
  },
  '/oral-hygiene-bad-breath': {
    title: 'Oral Hygiene and Bad Breath in Oxford', intro: 'Oral hygiene and help with bad breath',
    body: 'Good daily oral hygiene supports healthy teeth and gums. Persistent bad breath can have several causes, including oral health problems, dry mouth or other health factors, so ongoing symptoms are worth discussing with a dental professional.',
    sections: [['Daily oral care', 'Brush twice a day with fluoride toothpaste, clean between your teeth daily and follow any personalised advice from your dental team. Replace your toothbrush when worn.'], ['Persistent bad breath', 'If bad breath continues despite good oral hygiene, arrange a dental assessment. Your dentist can check for possible oral causes and advise whether further assessment is needed.'], ['Professional guidance', 'Ask your dental team to demonstrate cleaning techniques and recommend products suited to your teeth, gums and any dental appliances.']]
  },
  '/root-canal-treatment': {
    title: 'Root Canal Treatment in Oxford', intro: 'Root canal treatment',
    body: 'Root canal treatment may be recommended when the soft tissue inside a tooth (the dental pulp) becomes inflamed or infected. An examination, and sometimes dental X-rays, helps the dentist assess the tooth and discuss suitable options.',
    sections: [['Why it may be needed', 'Deep decay, cracks or injury can affect the pulp inside a tooth. Symptoms vary, and only a dental assessment can establish the cause of your problem.'], ['What to expect', 'If root canal treatment is appropriate, the dentist will explain the stages, likely appointments, restoration needed afterwards and any alternatives. Ask about comfort measures if you feel anxious.'], ['Aftercare', 'Follow the personalised aftercare instructions provided by your dental team and contact the practice if you have concerns after treatment.']]
  },
  '/orthodontic-treatment': {
    title: 'Orthodontic Treatment in Oxford', intro: 'Orthodontic treatment and teeth alignment',
    body: 'Orthodontic treatment aims to improve the position of teeth and, in some cases, the way the upper and lower teeth meet. The right approach depends on your bite, oral health and treatment goals.',
    sections: [['Your assessment', 'An orthodontic assessment considers tooth position, bite, gum health and your expectations. Your dentist can explain whether treatment is appropriate and whether a specialist opinion is needed.'], ['Treatment options and commitment', 'Different orthodontic appliances work in different ways. Ask about the proposed appliance, expected duration, appointments, costs, cleaning and the need for retainers after active treatment.'], ['Keeping teeth healthy', 'Good brushing and cleaning between teeth are especially important during orthodontic treatment. Follow the cleaning guidance given by your dental team.']]
  },
  '/dental-implants': {
    title: 'Dental Implants in Oxford', intro: 'Dental implant consultations',
    body: 'Dental implants may be one option for replacing missing teeth. They are placed in the jaw to support a replacement tooth or restoration. Suitability depends on a full clinical assessment, oral health and individual treatment goals.',
    sections: [['Assessment and planning', 'Your dentist may review your medical and dental history, examine your mouth and arrange imaging if needed. They will discuss whether implants are suitable and what other options are available.'], ['Treatment stages', 'Implant treatment is usually planned in stages and may take several months. Your clinician should explain the proposed sequence, healing time, risks and expected maintenance.'], ['Long-term maintenance', 'Implants need daily cleaning and regular professional reviews, just like natural teeth. Your dentist can explain how to care for the implant and surrounding gum.']]
  },
  '/oral-teeth-extractions': {
    title: 'Tooth Extractions in Oxford', intro: 'Oral and tooth extraction assessments',
    body: 'A tooth extraction may be considered when a tooth cannot be predictably restored or when removal is recommended for another clinical reason. Your dentist will assess the tooth and explain the options before proceeding.',
    sections: [['Before an extraction', 'Tell your dentist about your medical history, medicines and any relevant allergies. The dentist will explain why removal is being considered, the procedure and possible alternatives.'], ['The procedure', 'The approach depends on the tooth and its position. Your clinician will discuss suitable anaesthesia, what you may feel and whether a more complex surgical procedure or referral is needed.'], ['Aftercare', 'Follow the written aftercare instructions carefully. Contact the practice if bleeding does not settle as advised, pain worsens or you develop concerning symptoms.']]
  },
  '/wisdom-teeth-removal': {
    title: 'Wisdom Teeth Removal in Oxford', intro: 'Wisdom teeth assessment and removal',
    body: 'Wisdom teeth are the last molars at the back of the mouth. They do not always need to be removed. Your dentist can assess symptoms, position and oral health before recommending a course of action.',
    sections: [['When assessment is useful', 'Arrange an assessment if you have pain, swelling, repeated gum irritation or difficulty cleaning around a wisdom tooth. Dental imaging may be recommended to understand its position.'], ['Considering removal', 'Removal may be considered when a wisdom tooth causes recurring problems or contributes to other dental concerns. Your dentist will explain the benefits, risks and alternatives.'], ['Recovery and aftercare', 'If removal is advised, ask about expected recovery, eating, cleaning, pain relief and which symptoms should prompt you to contact the practice.']]
  },
  '/nervous-patients': {
    title: 'Nervous Patients Welcome in Oxford', intro: 'Dental care at a pace that feels manageable',
    body: 'Feeling nervous about dental visits is common. Let the practice know about your concerns when you enquire so the team can discuss what may help you feel informed and more comfortable.',
    sections: [['Tell us what worries you', 'You may find it helpful to explain whether you are worried about pain, sounds, previous experiences or not knowing what will happen. You can ask questions before deciding on treatment.'], ['Agree a plan together', 'Ask your dentist to explain each step, discuss ways to pause during an appointment and outline comfort options that may be suitable for you.'], ['Take one step at a time', 'A first visit can focus on talking through your concerns and understanding your oral health. You can discuss the next steps with the dental team.']]
  },
  '/teeth-whitening': {
    title: 'Teeth Whitening in Oxford', intro: 'Professional teeth whitening',
    body: 'Teeth whitening may improve the appearance of natural teeth for suitable patients. A dental assessment helps identify the cause of discolouration and whether whitening is appropriate.',
    sections: [['Before whitening', 'Your dentist should check your oral health and explain realistic results, limitations and any potential sensitivity. Existing fillings, crowns and veneers do not whiten in the same way as natural teeth.'], ['Personalised advice', 'Ask the practice about available whitening options, expected results, costs and how to minimise sensitivity.']]
  },
  '/composite-bonding': {
    title: 'Composite Bonding in Oxford', intro: 'Composite bonding',
    body: 'Composite bonding uses tooth-coloured material to make selected changes to the appearance of teeth. It is not suitable for every concern, so an assessment is important.',
    sections: [['Treatment planning', 'Your dentist will discuss the appearance you would like to achieve, suitability, maintenance and alternative treatments. Ask whether the proposed change is likely to be durable and what repairs may involve.'], ['Arrange an assessment', 'Contact the practice to discuss whether composite bonding may be appropriate for you.']]
  }
}

export const pageContent = {
  '/about-us': {
    title: 'About Oxford Dental Centre', description: 'Learn about Oxford Dental Centre, our approach to personalised dental care and principal dentist Dr Leonard Bowora.',
    intro: 'Personalised dental care in a welcoming environment',
    body: 'Oxford Dental Centre describes itself as a family dental clinic in Oxford, established in 2004, with a focus on personalised care and continuity.',
    sections: [
      ['Meet the principal dentist', 'The practice identifies Dr Leonard Bowora as its principal dentist and dental surgeon. His published qualifications include MSc (Oral Surgery), BChD, DCR(T), PDD (US) and a Diploma in Implantology from Lille, France. His published GDC registration number is 75199.'],
      ['Professional associations', 'The practice profile lists Dr Bowora as an Associate Fellow of the American Academy of Implant Dentistry (AAID).'],
      ['Our approach', 'The practice describes an approach centred on tailoring care to individual needs and helping patients understand their treatment options.']
    ]
  },
  '/fees-and-finance': {
    title: 'Dental Fees and Finance', description: 'Read Oxford Dental Centre’s published consultation fees and how individual treatment estimates are discussed.',
    intro: 'Clear information about fees',
    body: 'Oxford Dental Centre publishes typical consultation fees and explains that treatment costs depend on individual needs. Contact the practice to confirm current fees before arranging care.',
    sections: [
      ['Consultation fees', 'The practice website lists typical consultation fees of £95 for adults and £65 for children. Please confirm the current fee with the practice when arranging your appointment, as prices may change.'],
      ['Treatment estimates', 'Treatment costs depend on the complexity of your individual needs. The practice says it provides a treatment plan and fee estimate after your consultation, so you can discuss the proposed care and costs before deciding.'],
      ['Payment and finance options', 'The practice website does not publish specific payment plans or finance terms. Contact the practice to ask which payment methods or finance options, if any, are currently available.']
    ]
  },
  '/faqs': {
    title: 'Patient FAQs', description: 'Answers to common questions about appointments, fees, opening hours and visiting Oxford Dental Centre.',
    intro: 'Questions before your visit',
    body: 'Find practical information about contacting the practice, consultation fees and what to expect. For advice about your own dental health, contact a dental professional.',
    sections: [
      ['How do I arrange an appointment?', `Call the practice on ${practice.phone} during opening hours. You can also use the appointment request form, which prepares an email for you to review and send. A request is not a confirmed booking; the practice will need to confirm availability.`],
      ['What are the opening hours?', `${practice.openingHours}. ${practice.weekendHours}`],
      ['How much is a consultation?', 'The practice website lists typical consultation fees of £95 for adults and £65 for children. Confirm the current fee when booking, as prices may change.'],
      ['When will I know the cost of treatment?', 'Treatment costs depend on your individual needs. The practice says it will discuss a treatment plan and fee estimate after a consultation. Ask about costs and alternatives before deciding on treatment.'],
      ['Where is the practice?', `Oxford Dental Centre is at ${practice.address}. Use the Get directions link on the Contact Us page for a map route.`],
      ['Is parking or public transport information available?', `The practice website does not publish parking or public transport details. Call ${practice.phone} before your visit if you need current travel or access information.`],
      ['What if I have an urgent dental problem?', `Call the practice during opening hours. For out-of-hours guidance, call ${practice.emergencyPhone} and follow the instructions provided. If you have difficulty breathing or swallowing, or rapidly spreading facial or neck swelling, seek emergency medical help.`],
      ['Can I tell the practice if I feel nervous?', 'Yes. Let the team know when you contact them so you can discuss your concerns and ask what to expect before deciding on next steps.']
    ]
  },
  '/contact-us': {
    title: 'Contact Oxford Dental Centre', description: 'Contact Oxford Dental Centre at 162 Banbury Road, Oxford OX2 7BT to enquire about dental appointments.',
    intro: 'We are here to help', body: 'Contact the practice to enquire about appointments, treatments or patient information.',
    sections: [['Address', practice.address], ['Telephone', practice.phone], ['Email', practice.email], ['Opening hours', `${practice.openingHours}. ${practice.weekendHours}. Please contact the practice to confirm availability.`]]
  },
  ...Object.fromEntries(Object.entries(servicePages).map(([path, page]) => [path, {
    ...page,
    description: `${page.title}. Learn about the service, what an assessment may involve and how to contact Oxford Dental Centre.`,
  }]))
}
