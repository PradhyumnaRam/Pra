-- ============================================================
--  e-Purohita — Phase 8: Festivals category
--
--  Adds a new "Festivals" category with major Hindu festivals
--  where a purohit is typically hired.
--
--  Run in Supabase → SQL Editor → New query → Run
-- ============================================================

-- 1. Insert the new category
insert into ceremony_categories (slug, name, sanskrit_name, description, icon, sort_order) values
  ('festivals', 'Festivals', 'उत्सव', 'Traditional Hindu festivals — major celebrations throughout the year where a purohit performs the sacred rituals.', '🎉', 8)
on conflict (slug) do update set
  name = excluded.name,
  sanskrit_name = excluded.sanskrit_name,
  description = excluded.description,
  icon = excluded.icon,
  sort_order = excluded.sort_order;

-- 2. Insert festivals
-- Note: Krishna Janmashtami and Shivaratri are kept in Vratas too (as per user preference)
create or replace function _get_cat(cat_slug text) returns uuid as $$
  select id from ceremony_categories where slug = cat_slug limit 1;
$$ language sql stable;

insert into ceremonies (slug, name, sanskrit_name, description, occasion, duration_hours, price_min, price_max, alternate_names, category_id, is_active, sort_order, base_price, icon) values

  -- MAJOR PAN-INDIAN FESTIVALS
  ('ganesha-chaturthi-festival', 'Ganesha Chaturthi', 'गणेश चतुर्थी', 'Grand celebration of Lord Ganesha''s birth — 10-day festival with daily puja, culminating in visarjan.', 'Bhadrapada Shukla Chaturthi (Aug-Sep)', 3, 5000, 15000, ARRAY['vinayaka chaturthi','ganpati festival','ganesh utsav','ganesh chaturthi'], _get_cat('festivals'), true, 200, 8000, '🐘'),

  ('deepavali-lakshmi-puja', 'Deepavali Lakshmi Puja', 'दीपावली लक्ष्मी पूजा', 'Grand puja to Goddess Lakshmi on the main night of Deepavali for prosperity in the coming year.', 'Kartika Amavasya (Oct-Nov)', 2.5, 4000, 10000, ARRAY['diwali','deepavali','festival of lights','lakshmi pujan'], _get_cat('festivals'), true, 201, 6000, '🪔'),

  ('naraka-chaturdashi', 'Naraka Chaturdashi', 'नरक चतुर्दशी', 'The day before Deepavali — early morning abhyanga snana and puja marking Krishna''s victory over Narakasura.', 'Ashwayuja Krishna Chaturdashi (Oct-Nov)', 1.5, 2500, 6000, ARRAY['chhoti diwali','naraka chaturdasi'], _get_cat('festivals'), true, 202, 3500, '🌙'),

  ('dhanteras', 'Dhanteras', 'धनतेरस', 'First day of Deepavali festivities — worship of Kubera and Dhanvantari for wealth and health.', 'Kartika Krishna Trayodashi (Oct-Nov)', 1.5, 2500, 6000, ARRAY['dhantrayodashi','dhan teras'], _get_cat('festivals'), true, 203, 3500, '💰'),

  ('govardhan-puja', 'Govardhan Puja', 'गोवर्धन पूजा', 'Day after Deepavali — worship of Govardhan Hill commemorating Krishna lifting it to protect villagers.', 'Kartika Shukla Pratipada (Oct-Nov)', 1.5, 2500, 5500, ARRAY['annakut','anna kuta'], _get_cat('festivals'), true, 204, 3500, '⛰️'),

  ('bhai-dooj', 'Bhai Dooj', 'भाई दूज', 'Sister-brother bond celebration two days after Deepavali.', 'Kartika Shukla Dwitiya (Oct-Nov)', 1, 2000, 4500, ARRAY['bhau beej','yama dwitiya'], _get_cat('festivals'), true, 205, 3000, '👫'),

  -- NAVARATRI GROUP
  ('sharad-navaratri', 'Sharad Navaratri', 'शरद नवरात्रि', 'Nine-night festival of the Divine Mother — daily puja to Durga, Lakshmi, and Saraswati in her nine forms.', 'Ashwayuja Shukla Pratipada (Sep-Oct)', 2.5, 6000, 18000, ARRAY['navratri','navadurga','nine nights'], _get_cat('festivals'), true, 210, 10000, '⚔️'),

  ('durga-ashtami', 'Durga Ashtami', 'दुर्गा अष्टमी', 'The 8th day of Navaratri — Sandhi puja to Goddess Durga in her most fierce form.', 'Ashwayuja Shukla Ashtami (Sep-Oct)', 2, 3500, 8000, ARRAY['maha ashtami'], _get_cat('festivals'), true, 211, 5000, '🗡️'),

  ('mahanavami', 'Mahanavami', 'महानवमी', 'The 9th day of Navaratri — final day of Devi worship, includes Ayudha Puja in South India.', 'Ashwayuja Shukla Navami (Sep-Oct)', 2, 3500, 8000, ARRAY['saraswati puja','ayudha puja day'], _get_cat('festivals'), true, 212, 5000, '📚'),

  ('vijayadashami-dussehra', 'Vijayadashami (Dussehra)', 'विजयदशमी', '10th day — celebrates the victory of good over evil, when Rama defeated Ravana and Durga defeated Mahishasura.', 'Ashwayuja Shukla Dashami (Sep-Oct)', 2, 3500, 8000, ARRAY['dussehra','dasara','vijaya dashami'], _get_cat('festivals'), true, 213, 5000, '🏹'),

  -- SPRING FESTIVALS
  ('ugadi', 'Ugadi', 'उगादि', 'Kannada/Telugu new year — Panchanga Sravana, tasting Ugadi pachadi symbolizing life''s flavors.', 'Chaitra Shukla Pratipada (Mar-Apr)', 2, 3000, 7000, ARRAY['gudi padwa','yugadi','samvatsara adi'], _get_cat('festivals'), true, 220, 4500, '🌸'),

  ('gudi-padwa', 'Gudi Padwa', 'गुड़ी पड़वा', 'Marathi new year — hoisting of the Gudi flag as symbol of victory and prosperity.', 'Chaitra Shukla Pratipada (Mar-Apr)', 2, 3000, 7000, ARRAY['marathi new year'], _get_cat('festivals'), true, 221, 4500, '🏳️'),

  ('ram-navami', 'Ram Navami', 'राम नवमी', 'Celebration of Lord Rama''s birth — special puja, Ramayana parayana.', 'Chaitra Shukla Navami (Mar-Apr)', 2, 3000, 7000, ARRAY['sri rama navami','rama navami'], _get_cat('festivals'), true, 222, 4500, '🏹'),

  ('hanuman-jayanti', 'Hanuman Jayanti', 'हनुमान जयन्ती', 'Celebration of Lord Hanuman''s birth — special abhisheka and Hanuman Chalisa recitations.', 'Chaitra Purnima (Mar-Apr)', 2, 3000, 6500, ARRAY['hanumat jayanti','anjaneya jayanti'], _get_cat('festivals'), true, 223, 4500, '🐒'),

  ('vasant-panchami', 'Vasant Panchami', 'वसन्त पञ्चमी', 'Festival dedicated to Goddess Saraswati — invocation of knowledge and arts.', 'Magha Shukla Panchami (Jan-Feb)', 1.5, 2500, 5500, ARRAY['saraswati puja','basant panchami','shree panchami'], _get_cat('festivals'), true, 224, 3500, '📖'),

  ('akshaya-tritiya', 'Akshaya Tritiya', 'अक्षय तृतीया', 'Highly auspicious day — any puja performed brings lasting benefits. Popular for new ventures.', 'Vaishakha Shukla Tritiya (Apr-May)', 1.5, 3000, 6000, ARRAY['akha teej','akshay tritiya'], _get_cat('festivals'), true, 225, 4000, '💎'),

  -- WINTER / HARVEST FESTIVALS
  ('makara-sankranti', 'Makara Sankranti', 'मकर सङ्क्रान्ति', 'Sun''s entry into Makara rashi — harvest festival, sacred bathing, and Surya puja.', 'Around 14-15 January', 2, 3000, 6500, ARRAY['sankranti','pongal','uttarayan','lohri','til sankranti'], _get_cat('festivals'), true, 230, 4500, '☀️'),

  ('pongal', 'Pongal', 'पोङ्गल', 'Four-day Tamil harvest festival — Bhogi, Thai Pongal, Mattu Pongal, Kaanum Pongal.', 'Around 14-17 January', 2, 3000, 6500, ARRAY['thai pongal','tamil harvest'], _get_cat('festivals'), true, 231, 4500, '🌾'),

  ('ratha-saptami', 'Ratha Saptami', 'रथ सप्तमी', 'Surya Jayanti — worship of the Sun god, considered the day the Sun turned his chariot northward.', 'Magha Shukla Saptami (Jan-Feb)', 1.5, 2500, 5500, ARRAY['surya jayanti','magha saptami'], _get_cat('festivals'), true, 232, 3500, '☀️'),

  -- OTHERS
  ('guru-purnima', 'Guru Purnima', 'गुरु पूर्णिमा', 'Sacred day of reverence to gurus — pada puja, Vyasa puja.', 'Ashadha Purnima (Jul)', 2, 3000, 6000, ARRAY['vyasa purnima','guru pooja'], _get_cat('festivals'), true, 240, 4000, '🕉️'),

  ('raksha-bandhan', 'Raksha Bandhan', 'रक्षा बन्धन', 'Sacred thread festival between siblings — also includes Upakarma (Janivara change) for Brahmins.', 'Shravana Purnima (Jul-Aug)', 1.5, 2500, 5500, ARRAY['rakhi purnima','avani avittam','upakarma'], _get_cat('festivals'), true, 241, 3500, '🎗️'),

  ('kartika-purnima', 'Kartika Purnima', 'कार्तिक पूर्णिमा', 'Sacred full moon day — Deepotsava, Tulsi Vivaha rituals, sacred river bathing.', 'Kartika Purnima (Nov)', 2, 3000, 6000, ARRAY['tripurari purnima','deva diwali'], _get_cat('festivals'), true, 242, 4000, '🌕'),

  ('naga-panchami', 'Naga Panchami', 'नाग पञ्चमी', 'Worship of the serpent deities for protection and blessings.', 'Shravana Shukla Panchami (Jul-Aug)', 1.5, 2500, 5500, ARRAY['naga chaturthi','nagula chavithi'], _get_cat('festivals'), true, 243, 3500, '🐍'),

  ('vaikuntha-ekadashi', 'Vaikuntha Ekadashi', 'वैकुण्ठ एकादशी', 'Most sacred Ekadashi — worship of Lord Vishnu, opening of Vaikuntha Dwar in temples.', 'Margashira Shukla Ekadashi (Dec-Jan)', 2, 3000, 6500, ARRAY['mukkoti ekadashi','swarga vathil','moksha ekadashi'], _get_cat('festivals'), true, 244, 4000, '🚪'),

  ('chhath-puja', 'Chhath Puja', 'छठ पूजा', 'Four-day festival honoring Surya (Sun) and Chhathi Maiya — special sunrise/sunset arghyas.', 'Kartika Shukla Shashti (Oct-Nov)', 3, 4000, 9000, ARRAY['chhathi maiya','surya shashti'], _get_cat('festivals'), true, 245, 6000, '🌅'),

  ('holi', 'Holi (Kama Dahana)', 'होली', 'Festival of colors — includes Holika Dahana bonfire ritual the night before.', 'Phalguna Purnima (Mar)', 1.5, 2500, 5500, ARRAY['holika dahana','festival of colors','kama dahana'], _get_cat('festivals'), true, 246, 3500, '🎨'),

  -- KRISHNA & VISHNU FESTIVALS
  ('krishna-jayanti-festival', 'Krishna Jayanti', 'कृष्ण जयन्ती', 'Grand celebration of Krishna''s birth — abhisheka, jhulan puja, midnight arati.', 'Shravana Krishna Ashtami (Aug-Sep)', 3, 4000, 9000, ARRAY['janmashtami','gokulashtami','sri krishna jayanti'], _get_cat('festivals'), true, 250, 5500, '🌙'),

  ('shivaratri-festival', 'Maha Shivaratri', 'महाशिवरात्रि', 'Great night of Shiva — all-night abhisheka, rudrabhisheka in 4 yamas.', 'Phalguna Krishna Chaturdashi (Feb-Mar)', 4, 5000, 12000, ARRAY['maha shivratri','shivratri','night of shiva'], _get_cat('festivals'), true, 251, 7500, '🔱')

on conflict (slug) do update set
  name = excluded.name,
  sanskrit_name = excluded.sanskrit_name,
  description = excluded.description,
  occasion = excluded.occasion,
  duration_hours = excluded.duration_hours,
  price_min = excluded.price_min,
  price_max = excluded.price_max,
  alternate_names = excluded.alternate_names,
  category_id = excluded.category_id,
  is_active = excluded.is_active,
  sort_order = excluded.sort_order,
  base_price = excluded.base_price,
  icon = excluded.icon;

drop function if exists _get_cat(text);

-- VERIFY
select c.name as category, c.sanskrit_name, count(cer.id) as ceremony_count
from ceremony_categories c
left join ceremonies cer on cer.category_id = c.id and cer.is_active = true
group by c.id, c.name, c.sanskrit_name, c.sort_order
order by c.sort_order;
