import React, { useState, useEffect, useRef } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import Navbar from '../components/Navbar';
import logoImg from '../images/logo.png';

// יבוא התמונות לכרטיסי העשייה
import educationalImg from '../images/Educational assistance.png';
import mentoringImg from '../images/Mentoring.png';
import workshopsImg from '../images/Workshops.png';

// יבוא התמונות לגלריה
import img0 from '../images/activity.png';
import img1 from '../images/activity1.png';
import img2 from '../images/activity2.png';
import img3 from '../images/activity3.png';
import img4 from '../images/activity4.png';
import img5 from '../images/activity5.png';
import img6 from '../images/activity6.png';
import img7 from '../images/activity7.png';
import img9 from '../images/activity9.png';
import img10 from '../images/activity10.png';
import img11 from '../images/activity11.png';
import img12 from '../images/activity12.png';

import './stylepages/HomePage.css';

interface IContactInput {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  message: string;
}

interface HomePageProps {
  onNavigateToDonate?: () => void;
}

type DonateModalType = 'bank' | 'horatKava' | 'phone' | null;

// רכיב פנימי שמשומש מחדש בטופס (למניעת כפילות קוד)
interface ContactFormProps {
  idPrefix: string;
  onSubmit: SubmitHandler<IContactInput>;
}

const ContactForm: React.FC<ContactFormProps> = ({ idPrefix, onSubmit }) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitSuccessful },
  } = useForm<IContactInput>();

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="contact-form" noValidate>
      {isSubmitSuccessful && (
        <div className="success-message">
          הודעתך נשלחה בהצלחה! נחזור אליך בהקדם.
        </div>
      )}

      <div className="form-group">
        <input
          id={`${idPrefix}-firstName`}
          type="text"
          placeholder="שם פרטי"
          {...register('firstName', { required: 'שדה חובה' })}
          className={errors.firstName ? 'input-error' : ''}
        />
        {errors.firstName && <span className="error-msg">{errors.firstName.message}</span>}
      </div>

      <div className="form-group">
        <input
          id={`${idPrefix}-lastName`}
          type="text"
          placeholder="שם משפחה"
          {...register('lastName', { required: 'שדה חובה' })}
          className={errors.lastName ? 'input-error' : ''}
        />
        {errors.lastName && <span className="error-msg">{errors.lastName.message}</span>}
      </div>

      <div className="form-group">
        <input
          id={`${idPrefix}-email`}
          type="email"
          placeholder="אימייל"
          {...register('email', {
            required: 'שדה חובה',
            pattern: {
              value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
              message: 'כתובת אימייל לא תקינה',
            },
          })}
          className={errors.email ? 'input-error' : ''}
        />
        {errors.email && <span className="error-msg">{errors.email.message}</span>}
      </div>

      <div className="form-group">
        <input
          id={`${idPrefix}-phone`}
          type="tel"
          placeholder="מספר טלפון"
          {...register('phone', {
            required: 'שדה חובה',
            pattern: {
              value: /^0\d{8,9}$/,
              message: 'מספר טלפון לא תקין',
            },
          })}
          className={errors.phone ? 'input-error' : ''}
        />
        {errors.phone && <span className="error-msg">{errors.phone.message}</span>}
      </div>

      <div className="form-group">
        <textarea
          id={`${idPrefix}-message`}
          rows={4}
          placeholder="כתוב את הודעתך כאן..."
          {...register('message', { required: 'שדה חובה' })}
          className={errors.message ? 'input-error' : ''}
        />
        {errors.message && <span className="error-msg">{errors.message.message}</span>}
      </div>

      <button type="submit" className="contact-submit-btn">
        שלח הודעה
      </button>
    </form>
  );
};

export const Home: React.FC<HomePageProps> = ({ onNavigateToDonate }) => {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [activeDonateModal, setActiveDonateModal] = useState<DonateModalType>(null);
  const [isGalleryVisible, setIsGalleryVisible] = useState(false);
  const galleryRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsGalleryVisible(true);
          if (galleryRef.current) {
            observer.unobserve(galleryRef.current);
          }
        }
      },
      { threshold: 0.15 }
    );

    if (galleryRef.current) {
      observer.observe(galleryRef.current);
    }

    return () => {
      if (galleryRef.current) {
        observer.unobserve(galleryRef.current);
      }
    };
  }, []);

  const galleryImages = [
    { id: 0, src: img0, alt: 'עמותה בפעילות' },
    { id: 1, src: img1, alt: 'עמותה בפעילות 1' },
    { id: 2, src: img2, alt: 'עמותה בפעילות 2' },
    { id: 3, src: img3, alt: 'עמותה בפעילות 3' },
    { id: 4, src: img4, alt: 'עמותה בפעילות 4' },
    { id: 5, src: img5, alt: 'עמותה בפעילות 5' },
    { id: 6, src: img6, alt: 'עמותה בפעילות 6' },
    { id: 7, src: img7, alt: 'עמותה בפעילות 7' },
    { id: 9, src: img9, alt: 'עמותה בפעילות 9' },
    { id: 10, src: img10, alt: 'עמותה בפעילות 10' },
    { id: 11, src: img11, alt: 'עמותה בפעילות 11' },
    { id: 12, src: img12, alt: 'עמותה בפעילות 12' },
  ];

  const onSubmitModal: SubmitHandler<IContactInput> = (data) => {
    console.log('נתוני טופס Modal שנשלחו:', data);
    setIsContactOpen(false);
  };

  const onSubmitBottom: SubmitHandler<IContactInput> = (data) => {
    console.log('נתוני טופס תחתית העמוד שנשלחו:', data);
  };

  const handleOpenContact = () => {
    setIsContactOpen(true);
  };

  const handleCloseContact = () => {
    setIsContactOpen(false);
  };

  const handleNavigateToDonate = () => {
    if (onNavigateToDonate) {
      onNavigateToDonate();
    }
  };

  return (
    <div className="home-container">
      <Navbar onOpenContact={handleOpenContact} onNavigateToDonate={handleNavigateToDonate} />

      {/* Hero Section */}
      <main className="home-hero">
        {/* אלמנט SVG של עיטורי זהב זורמים ועשירים לרוחב העמוד */}
        <div className="gold-decorations-wrapper">
          <svg
            viewBox="0 0 1200 300"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="gold-decor-svg"
          >
            <defs>
              <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#F6D365" />
                <stop offset="30%" stopColor="#FDA085" />
                <stop offset="50%" stopColor="#D4AF37" />
                <stop offset="70%" stopColor="#F3A152" />
                <stop offset="100%" stopColor="#E6C875" />
              </linearGradient>
            </defs>
            {/* קווי סלסול ועיקולים מרכזיים בסגנון התמונה */}
            <path
              d="M -50 180 Q 150 290 300 150 T 600 120 T 900 220 T 1250 100"
              stroke="url(#goldGradient)"
              strokeWidth="5"
              fill="none"
              strokeLinecap="round"
            />
            <path
              d="M -20 120 C 120 20 220 250 350 180 C 500 100 700 260 850 140 C 1000 30 1150 180 1250 150"
              stroke="url(#goldGradient)"
              strokeWidth="3.5"
              fill="none"
              strokeLinecap="round"
              opacity="0.85"
            />
            <path
              d="M 50 220 Q 200 80 400 200 T 800 180 T 1150 250"
              stroke="url(#goldGradient)"
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
              opacity="0.6"
            />
          </svg>
        </div>

        <div className="home-logo-container">
          <img src={logoImg} alt="Logo" className="home-logo" />
        </div>

        <div className="curved-text-container">
          <svg viewBox="0 0 500 150" className="curved-svg">
            <path id="curve" fill="transparent" d="M 50 20 Q 250 200 450 20" />
            <text className="curved-text-content">
              <textPath href="#curve" startOffset="50%" textAnchor="middle">
                הבית השלם של הילדים.
              </textPath>
            </text>
          </svg>
        </div>
      </main>

      {/* section אודותינו */}
      <section id="about-us" className="about-section">
        <h2 className="about-title">אודות בית ביחד</h2>
        <p className="about-text">
          עמותת "בית ביחד" הוקמה כדי להעניק מעטפת חמה, מקיפה ואוהבת לילדים להורים גרושים ולבני משפחותיהם.
          מתוך אמונה שלכל ילד מגיעה תחושת ביטחון ושמחה, העמותה דואגת לכל צרכיהם הפיזיים – מארוחות חמות וביגוד ועד למשחקים, תעסוקה ומתנות.
          לצד התמיכה החומרית, מתנדבי העמותה מעניקים לילדים מלווים מסורים, זמן איכות, אוזן קשבת והמון חום ואכפתיות.
          כלל השירותים והפעילויות ניתנים בחינם לחלוטין, במטרה להקל על ההורים ולהבטיח לכל ילד בית תומך ומחבק.
        </p>
        <button className="contact-submit-btn" style={{ marginTop: '20px' }} onClick={handleOpenContact}>
          לכל דבר מוזמנים ליצור איתנו קשר
        </button>
      </section>

      {/* section העשייה שלנו */}
      <section id="our-work" className="work-section">
        <div className="work-header">
          <h2 className="work-title">ככה העמותה שלנו משמחת ומחזקת ילדים:</h2>
        </div>

        <div className="cards-grid">
          <div className="flip-card">
            <div className="flip-card-inner">
              <div className="flip-card-front">
                <div className="card-image-wrapper"></div>
                <div className="card-front-title">תמיכה חומרית וציוד</div>
              </div>
              <div className="flip-card-back">
                <p className="card-back-text">
                  דואגים לכל הצרכים הפיזיים: מארוחות חמות וביגוד איכותי ועד למשחקים ומתנות שמשמחות את הלב.
                </p>
              </div>
            </div>
          </div>

          <div className="flip-card">
            <div className="flip-card-inner">
              <div className="flip-card-front">
                <div className="card-image-wrapper">
                  <img src={mentoringImg} alt="חונכות וזמן איכות" className="card-image" />
                </div>
                <div className="card-front-title">חונכות וזמן איכות</div>
              </div>
              <div className="flip-card-back">
                <p className="card-back-text">
                  מלווים מסורים שמעניקים לילדים יחס אישי, אוזן קשבת, עזרה בלימודים והמון חום ואכפתיות.
                </p>
              </div>
            </div>
          </div>

          <div className="flip-card">
            <div className="flip-card-inner">
              <div className="flip-card-front">
                <div className="card-image-wrapper"></div>
                <div className="card-front-title">פעילויות וימי כיף</div>
              </div>
              <div className="flip-card-back">
                <p className="card-back-text">
                  מארגנים ימי שיא, סדנאות חווייתיים ואירועים מיוחדים כדי להעניק לילדים רגעים של שמחה וגיבוש.
                </p>
              </div>
            </div>
          </div>

          <div className="flip-card">
            <div className="flip-card-inner">
              <div className="flip-card-front">
                <div className="card-image-wrapper">
                  <img src={educationalImg} alt="סיוע לימודי" className="card-image" />
                </div>
                <div className="card-front-title">סיוע לימודי</div>
              </div>
              <div className="flip-card-back">
                <p className="card-back-text">
                  מערך עזרה בהכנת שיעורי בית, תגבורים לימודיים והכנה למבחנים כדי להבטיח הצלחה וביטחון עצמי.
                </p>
              </div>
            </div>
          </div>

          <div className="flip-card">
            <div className="flip-card-inner">
              <div className="flip-card-front">
                <div className="card-image-wrapper">
                  <img src={workshopsImg} alt="סדנאות והעצמה" className="card-image" />
                </div>
                <div className="card-front-title">סדנאות והעצמה</div>
              </div>
              <div className="flip-card-back">
                <p className="card-back-text">
                  חוגים יצירתיים, סדנאות מיומנויות חיים ופעילויות המעניקות לילדים כלים להתפתחות אישית ורגשית.
                </p>
              </div>
            </div>
          </div>

          <div className="flip-card">
            <div className="flip-card-inner">
              <div className="flip-card-front">
                <div className="card-image-wrapper"></div>
                <div className="card-front-title">ערכות חג ומתנות</div>
              </div>
              <div className="flip-card-back">
                <p className="card-back-text">
                  חלוקת ערכות חגיגיות, מתנות ימי הולדת והפתעות שמביאות אור וחיוך לכל בית.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* section גלריה */}
      <section
        id="gallery"
        ref={galleryRef}
        className={`gallery-section ${isGalleryVisible ? 'animate' : ''}`}
      >
        <h2 className="gallery-title">העמותה בפעילות</h2>
        <div className="gallery-grid">
          {galleryImages.map((image, index) => (
            <div
              key={image.id}
              className="gallery-item"
              style={{ '--i': index } as React.CSSProperties}
            >
              <img src={image.src} alt={image.alt} className="gallery-image" />
              <div className="gallery-overlay">
                <span>{image.alt}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* section מילים מהלב */}
      <section id="words-of-kids" className="words-section">
        <h2 className="words-title">מילים מהלב - מה שילדים מספרים:</h2>
        <div className="quotes-grid">
          <div className="quote-card">
            <span className="quote-mark">“</span>
            <p className="quote-text">
              "מאז שהגעתי ל'בית ביחד', הרגשתי שפתאום יש לי מקום שבו באמת מבינים אותי. מעבר לזה שיש שם ארוחה חמה, משחקים וכל מה שאני צריך, הכי חשוב לי זה שיש מי שמקשיב לי, נותן לי זמן מכל הלב ומשרה עליי תחושה שאני לא לבד. זה מביא לי המון שקט ושמחה."
            </p>
            <div className="quote-author">- חיים, בן 16</div>
          </div>
          <div className="quote-card">
            <span className="quote-mark">“</span>
            <p className="quote-text">
              הימי כיף והמתנות שקיבלנו בחגים גרמו לי להרגיש שדואגים לנו ושמחים איתנו. זה נותן לי המון כוח וחיוך.
            </p>
            <div className="quote-author">- ישראל, בן 10</div>
          </div>
          <div className="quote-card">
            <span className="quote-mark">“</span>
            <p className="quote-text">
              "מאז שבאתי ל'בית ביחד' הכל נהיה לי הרבה יותר קל וכיף. תמיד מחכים לי שם חיוך גדול, ארוחה טעימה, משחקים ומתנות, אבל הכי כיף זה שיש מישהו שיושב איתי, משחק איתי ומקשיב לי באמת. זה עושה לי הכי טוב על הלב שאפשר!"
            </p>
            <div className="quote-author">- שלומי, בן 11</div>
          </div>
        </div>
      </section>

      {/* section שאלות ותשובות */}
      <section id="faq" className="faq-section">
        <h2 className="faq-main-title">שאלות ותשובות</h2>
        <div className="faq-grid">
          <div className="faq-card">
            <div className="faq-header">
              <h3 className="faq-question">למי מיועדות הפעילויות שלנו?</h3>
            </div>
            <div className="faq-body">
              <p className="faq-answer">
                הפעילויות שלנו מיועדות באהבה לילדים להורים גרושים, החל מגיל צעיר ועד ליום חתונתם. אנחנו כאן בשביל כל ילד שזקוק לרגע של הקלה, משענת של תמיכה, ושמחה אמיתית.
              </p>
            </div>
          </div>
          <div className="faq-card">
            <div className="faq-header">
              <h3 className="faq-question">איך פונים אלינו?</h3>
            </div>
            <div className="faq-body">
              <p className="faq-answer">
                הדרך להצטרף למשפחת "בית ביחד" פשוטה ונגישה לכולם. כל שנדרש הוא להגיע למזכירות העמותה, לבצע הרשמה קצרה – ומאותו רגע תוכלו ליהנות מכל המעטפת, הפעילויות והתמיכה שיש לנו להציע.
              </p>
            </div>
          </div>
          <div className="faq-card">
            <div className="faq-header">
              <h3 className="faq-question">מה מייחד אותנו מעמותות אחרות?</h3>
            </div>
            <div className="faq-body">
              <p className="faq-answer">
                מה שמאפיין את "בית ביחד" יותר מכל הוא הנוכחות האמיתית והאכפתית שלנו לצד הילדים. אנחנו לא רק מעניקים סיוע, אלא נמצאים כאן בשבילם בכל רגע – בלב פתוח ובקשר אישי בגובה העיניים.
              </p>
            </div>
          </div>
          <div className="faq-card">
            <div className="faq-header">
              <h3 className="faq-question">למי מיועדת העמותה?</h3>
            </div>
            <div className="faq-body">
              <p className="faq-answer">
                עמותת "בית ביחד" מיועדת לילדים ולבני נוער להורים גרושים, החל מגיל קטן ועד לצעדים הראשונים בבניית בית משלהם, וכן למשפחותיהם.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* section תרומה */}
      <section id="donate" className="donate-section">
        <div className="donate-container-box">
          <h2 className="donate-section-title">שותפים לשינוי</h2>
          <p className="donate-section-subtitle">
            בזכות התרומה שלכם, אנחנו יכולים להמשיך להעניק חום, בית, שמחה ותמיכה מלאה לילדים.
          </p>

          <div className="donate-cards-grid-layout">
            {/* שורה עליונה - 3 כרטיסים */}
            <div className="donate-row top-row">
              <div className="donate-card-box">
                <div className="donate-card-icon-svg">
                  <svg viewBox="0 0 24 24"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-2 10H7v-2h10v2zm0-4H7V7h10v2zm-4 8H7v-2h6v2z"/></svg>
                </div>
                <h3 className="donate-card-title-text">תרומה בהוראת קבע</h3>
                <button className="donate-card-action-btn" onClick={() => setActiveDonateModal('horatKava')}>
                  לתרומה &larr;
                </button>
              </div>

              <div className="donate-card-box">
                <div className="donate-card-icon-svg">
                  <svg viewBox="0 0 24 24"><path d="M17 1.01L7 1c-1.1 0-2 .9-2 2v18c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V3c0-1.1-.9-1.99-2-1.99zM17 19H7V5h10v14z"/></svg>
                </div>
                <h3 className="donate-card-title-text">תרומה בביט</h3>
                <button className="donate-card-action-btn" onClick={handleNavigateToDonate}>
                  לתרומה &larr;
                </button>
              </div>

              <div className="donate-card-box featured">
                <div className="donate-card-icon-svg">
                  <svg viewBox="0 0 24 24"><path d="M20 4H4c-1.11 0-1.99.89-1.99 2L2 18c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V6c0-1.11-.89-2-2-2zm0 14H4v-6h16v6zm0-10H4V6h16v2z"/></svg>
                </div>
                <h3 className="donate-card-title-text">תרומה בכרטיס אשראי</h3>
                <button className="donate-card-action-btn" onClick={handleNavigateToDonate}>
                  לתרומה &larr;
                </button>
              </div>
            </div>

            {/* שורה תחתונה - 2 כרטיסים */}
            <div className="donate-row bottom-row">
              <div className="donate-card-box">
                <div className="donate-card-icon-svg">
                  <svg viewBox="0 0 24 24"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>
                </div>
                <h3 className="donate-card-title-text">תרומה בשיחת טלפון</h3>
                <div className="donate-card-text-details">
                  בטלפון מס': <strong>0538207000</strong>
                </div>
                <button className="donate-card-action-btn" onClick={() => setActiveDonateModal('phone')}>
                  לתרומה &larr;
                </button>
              </div>

              <div className="donate-card-box">
                <div className="donate-card-icon-svg">
                  <svg viewBox="0 0 24 24"><path d="M4 10h3v7H4zm6.5 0h3v7h-3zM2 19h20v3H2zm15-9h3v7h-3zM12 1L2 6v2h20V6z"/></svg>
                </div>
                <h3 className="donate-card-title-text">תרומה בהעברה בנקאית</h3>
                <div className="donate-card-text-details">
                  מזרחי טפחות סניף <strong>430</strong> | מספר חשבון <strong>363197</strong><br />
                  ע"ש תמיד לצידכם ע"ר
                </div>
                <button className="donate-card-action-btn" onClick={() => setActiveDonateModal('bank')}>
                  לתרומה &larr;
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* סעיף צור קשר בתחתית */}
      <section id="contact" className="contact-section">
        <div className="contact-card">
          <h2 className="contact-title">לכל שאלה מוזמנים ליצור איתנו קשר</h2>
          <p className="contact-subtitle">
            אנחנו כאן לכל פנייה, שרבוט או מחשבה. נשמח לחזור אליכם בהקדם!
          </p>
          <ContactForm idPrefix="bottom" onSubmit={onSubmitBottom} />
        </div>
      </section>

      {/* Modal צור קשר */}
      {isContactOpen && (
        <div className="modal-overlay" onClick={handleCloseContact}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={handleCloseContact}>
              &times;
            </button>

            <h2 className="contact-title">לכל שאלה מוזמנים ליצור איתנו קשר</h2>
            <p className="contact-subtitle">
              אנחנו כאן לכל פנייה, שרבוט או מחשבה.
            </p>
            <ContactForm idPrefix="modal" onSubmit={onSubmitModal} />
          </div>
        </div>
      )}

      {/* Modals עבור אפשרויות התרומה */}

      {/* מודאל העברה בנקאית */}
      {activeDonateModal === 'bank' && (
        <div className="modal-overlay" onClick={() => setActiveDonateModal(null)}>
          <div className="modal-content donate-modal-box" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={() => setActiveDonateModal(null)}>
              &times;
            </button>
            <div className="donate-modal-icon">🏦</div>
            <h2 className="contact-title">פרטים להעברה בנקאית</h2>
            <div className="bank-details-box">
              <p><strong>שם החשבון:</strong> תמיד לצידכם ע"ר</p>
              <p><strong>בנק:</strong> מזרחי טפחות</p>
              <p><strong>סניף:</strong> 430</p>
              <p><strong>מספר חשבון:</strong> 363197</p>
            </div>
            <p className="donate-modal-note">
              לאחר העברת התרומה, מומלץ ליצור עמנו קשר לקבלת קבלה מוכרת במס (סעיף 46).
            </p>
          </div>
        </div>
      )}

      {/* מודאל הוראת קבע */}
      {activeDonateModal === 'horatKava' && (
        <div className="modal-overlay" onClick={() => setActiveDonateModal(null)}>
          <div className="modal-content donate-modal-box" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={() => setActiveDonateModal(null)}>
              &times;
            </button>
            <div className="donate-modal-icon">📜</div>
            <h2 className="contact-title">הוראת קבע בנקאית</h2>
            <p className="contact-subtitle">
              להקמת הרשאה לחיוב חשבון ישירות בבנק שלכם:
            </p>

            <div className="bank-details-box">
              <p><strong>שם החשבון:</strong> תמיד לצידכם ע"ר</p>
              <p><strong>בנק:</strong> מזרחי טפחות (20)</p>
              <p><strong>סניף:</strong> 430</p>
              <p><strong>מספר חשבון:</strong> 363197</p>
            </div>

            <button className="contact-submit-btn" onClick={() => setActiveDonateModal(null)}>
              אישור
            </button>
          </div>
        </div>
      )}

      {/* מודאל תרומה בטלפון */}
      {activeDonateModal === 'phone' && (
        <div className="modal-overlay" onClick={() => setActiveDonateModal(null)}>
          <div className="modal-content donate-modal-box" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={() => setActiveDonateModal(null)}>
              &times;
            </button>
            <div className="donate-modal-icon">📞</div>
            <h2 className="contact-title">תרומה טלפונית</h2>
            <p className="contact-subtitle">
              ניתן לתרום במוקד הטלפוני המאובטח שלנו:
            </p>
            <a href="tel:0538207000" className="phone-display-link">
              053-8207000
            </a>
            <p className="donate-modal-note">זמינים עבורכם א'-ה' 09:00 - 18:00</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;