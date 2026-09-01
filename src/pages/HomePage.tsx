import React, { useState, useEffect, useRef } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import Navbar from '../components/Navbar';
import logoImg from '../images/logo.png';

// יבוא התמונות החדשות לכרטיסי העשייה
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

export const Home: React.FC<HomePageProps> = ({ onNavigateToDonate }) => {
  // מצב לפתיחה וסגירה של חלון ה-Modal דרך ה-Navbar
  const [isContactOpen, setIsContactOpen] = useState(false);

  // מצב המציין אם הגלריה נכנסה למסך לצורך האנימציה
  const [isGalleryVisible, setIsGalleryVisible] = useState(false);
  const galleryRef = useRef<HTMLElement | null>(null);

  // useForm עבור טופס ה-Modal
  const modalForm = useForm<IContactInput>();

  // useForm עבור הטופס הקבוע בתחתית העמוד
  const bottomForm = useForm<IContactInput>();

  // מנגנון זיהוי גלילה לגלריה (Intersection Observer)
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

  // מערך 12 התמונות לגלריה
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
    modalForm.reset();
    setIsContactOpen(false);
  };

  const onSubmitBottom: SubmitHandler<IContactInput> = (data) => {
    console.log('נתוני טופס תחתית העמוד שנשלחו:', data);
    bottomForm.reset();
  };

  const handleOpenContact = () => {
    setIsContactOpen(true);
  };

  const handleCloseContact = () => {
    setIsContactOpen(false);
    modalForm.reset();
  };

  const handleNavigateToDonate = () => {
    if (onNavigateToDonate) {
      onNavigateToDonate();
    }
  };

  return (
    <div className="home-container">
      {/* מעבירים ל-Navbar את פונקציית הפתיחה */}
      <Navbar onOpenContact={handleOpenContact} />

      {/* Hero Section */}
      <main className="home-hero">
        <div className="home-logo-container">
          <img src={logoImg} alt="Logo" className="home-logo" />
        </div>

        {/* טקסט קעור מתחת ללוגו באמצעות SVG */}
        <div className="curved-text-container">
          <svg viewBox="0 0 500 150" className="curved-svg">
            <path
              id="curve"
              fill="transparent"
              d="M 50 20 Q 250 200 450 20"
            />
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
      </section>

      {/* section העשייה שלנו */}
      <section id="our-work" className="work-section">
        <div className="work-header">
          <h2 className="work-title">ככה העמותה שלנו משמחת ומחזקת ילדים:</h2>
        </div>

        <div className="cards-grid">
          {/* כרטיס 1 */}
          <div className="flip-card">
            <div className="flip-card-inner">
              <div className="flip-card-front">
                <div className="card-image-wrapper">
                  {/* מקום לתמונה בעתיד */}
                </div>
                <div className="card-front-title">תמיכה חומרית וציוד</div>
              </div>
              <div className="flip-card-back">
                <p className="card-back-text">
                  דואגים לכל הצרכים הפיזיים: מארוחות חמות וביגוד איכותי ועד למשחקים ומתנות שמשמחות את הלב.
                </p>
              </div>
            </div>
          </div>

          {/* כרטיס 2 - חונכות וזמן איכות */}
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

          {/* כרטיס 3 */}
          <div className="flip-card">
            <div className="flip-card-inner">
              <div className="flip-card-front">
                <div className="card-image-wrapper">
                  {/* מקום לתמונה בעתיד */}
                </div>
                <div className="card-front-title">פעילויות וימי כיף</div>
              </div>
              <div className="flip-card-back">
                <p className="card-back-text">
                  מארגנים ימי שיא, סדנאות חווייתיים ואירועים מיוחדים כדי להעניק לילדים רגעים של שמחה וגיבוש.
                </p>
              </div>
            </div>
          </div>

          {/* כרטיס 4 - סיוע לימודי */}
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

          {/* כרטיס 5 - סדנאות והעצמה */}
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

          {/* כרטיס 6 */}
          <div className="flip-card">
            <div className="flip-card-inner">
              <div className="flip-card-front">
                <div className="card-image-wrapper">
                  {/* מקום לתמונה בעתיד */}
                </div>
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

      {/* section גלריה - העמותה בפעילות */}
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
        <div className="donate-card">
          <h2 className="donate-section-title">שותפים לשינוי</h2>
          <p className="donate-section-subtitle">
            בזכות התרומה שלכם, אנחנו יכולים להמשיך להעניק חום, בית, שמחה ותמיכה מלאה לילדים.
          </p>
          <button className="donate-credit-btn" onClick={handleNavigateToDonate}>
            לתרומה בכרטיס אשראי
          </button>
        </div>
      </section>

      {/* סעיף צור קשר בתחתית העמוד */}
      <section id="contact" className="contact-section">
        <div className="contact-card">
          <h2 className="contact-title">לכל שאלה מוזמנים ליצור איתנו קשר</h2>
          <p className="contact-subtitle">
            אנחנו כאן לכל פנייה, שרבוט או מחשבה. נשמח לחזור אליכם בהקדם!
          </p>

          {bottomForm.formState.isSubmitSuccessful && (
            <div className="success-message">
              הודעתך נשלחה בהצלחה! נחזור אליך בהקדם.
            </div>
          )}

          <form onSubmit={bottomForm.handleSubmit(onSubmitBottom)} className="contact-form" noValidate>
            <div className="form-group">
              <input
                id="bottom-firstName"
                type="text"
                placeholder="שם פרטי"
                {...bottomForm.register('firstName', { required: 'שדה חובה' })}
                className={bottomForm.formState.errors.firstName ? 'input-error' : ''}
              />
              {bottomForm.formState.errors.firstName && (
                <span className="error-msg">{bottomForm.formState.errors.firstName.message}</span>
              )}
            </div>

            <div className="form-group">
              <input
                id="bottom-lastName"
                type="text"
                placeholder="שם משפחה"
                {...bottomForm.register('lastName', { required: 'שדה חובה' })}
                className={bottomForm.formState.errors.lastName ? 'input-error' : ''}
              />
              {bottomForm.formState.errors.lastName && (
                <span className="error-msg">{bottomForm.formState.errors.lastName.message}</span>
              )}
            </div>

            <div className="form-group">
              <input
                id="bottom-email"
                type="email"
                placeholder="אימייל"
                {...bottomForm.register('email', {
                  required: 'שדה חובה',
                  pattern: {
                    value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                    message: 'כתובת אימייל לא תקינה',
                  },
                })}
                className={bottomForm.formState.errors.email ? 'input-error' : ''}
              />
              {bottomForm.formState.errors.email && (
                <span className="error-msg">{bottomForm.formState.errors.email.message}</span>
              )}
            </div>

            <div className="form-group">
              <input
                id="bottom-phone"
                type="tel"
                placeholder="מספר טלפון"
                {...bottomForm.register('phone', {
                  required: 'שדה חובה',
                  pattern: {
                    value: /^0\d{8,9}$/,
                    message: 'מספר טלפון לא תקין',
                  },
                })}
                className={bottomForm.formState.errors.phone ? 'input-error' : ''}
              />
              {bottomForm.formState.errors.phone && (
                <span className="error-msg">{bottomForm.formState.errors.phone.message}</span>
              )}
            </div>

            <div className="form-group">
              <textarea
                id="bottom-message"
                rows={4}
                placeholder="כתוב את הודעתך כאן..."
                {...bottomForm.register('message', { required: 'שדה חובה' })}
                className={bottomForm.formState.errors.message ? 'input-error' : ''}
              />
              {bottomForm.formState.errors.message && (
                <span className="error-msg">{bottomForm.formState.errors.message.message}</span>
              )}
            </div>

            <button type="submit" className="contact-submit-btn">
              שלח הודעה
            </button>
          </form>
        </div>
      </section>

      {/* Modal - נפתח בלחיצה ב-Navbar */}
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

            <form onSubmit={modalForm.handleSubmit(onSubmitModal)} className="contact-form" noValidate>
              <div className="form-group">
                <input
                  id="modal-firstName"
                  type="text"
                  placeholder="שם פרטי"
                  {...modalForm.register('firstName', { required: 'שדה חובה' })}
                  className={modalForm.formState.errors.firstName ? 'input-error' : ''}
                />
                {modalForm.formState.errors.firstName && (
                  <span className="error-msg">{modalForm.formState.errors.firstName.message}</span>
                )}
              </div>

              <div className="form-group">
                <input
                  id="modal-lastName"
                  type="text"
                  placeholder="שם משפחה"
                  {...modalForm.register('lastName', { required: 'שדה חובה' })}
                  className={modalForm.formState.errors.lastName ? 'input-error' : ''}
                />
                {modalForm.formState.errors.lastName && (
                  <span className="error-msg">{modalForm.formState.errors.lastName.message}</span>
                )}
              </div>

              <div className="form-group">
                <input
                  id="modal-email"
                  type="email"
                  placeholder="אימייל"
                  {...modalForm.register('email', {
                    required: 'שדה חובה',
                    pattern: {
                      value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                      message: 'כתובת אימייל לא תקינה',
                    },
                  })}
                  className={modalForm.formState.errors.email ? 'input-error' : ''}
                />
                {modalForm.formState.errors.email && (
                  <span className="error-msg">{modalForm.formState.errors.email.message}</span>
                )}
              </div>

              <div className="form-group">
                <input
                  id="modal-phone"
                  type="tel"
                  placeholder="מספר טלפון"
                  {...modalForm.register('phone', {
                    required: 'שדה חובה',
                    pattern: {
                      value: /^0\d{8,9}$/,
                      message: 'מספר טלפון לא תקין',
                    },
                  })}
                  className={modalForm.formState.errors.phone ? 'input-error' : ''}
                />
                {modalForm.formState.errors.phone && (
                  <span className="error-msg">{modalForm.formState.errors.phone.message}</span>
                )}
              </div>

              <div className="form-group">
                <textarea
                  id="modal-message"
                  rows={4}
                  placeholder="כתוב את הודעתך כאן..."
                  {...modalForm.register('message', { required: 'שדה חובה' })}
                  className={modalForm.formState.errors.message ? 'input-error' : ''}
                />
                {modalForm.formState.errors.message && (
                  <span className="error-msg">{modalForm.formState.errors.message.message}</span>
                )}
              </div>

              <button type="submit" className="contact-submit-btn">
                שלח הודעה
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;