import React, { useState } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import Navbar from '../components/Navbar';
import logoImg from '../images/logo.png';
import './stylepages/HomePage.css';

interface IContactInput {
  fullName: string;
  email: string;
  phone: string;
  message: string;
}

export const Home: React.FC = () => {
  // מצב לפתיחה וסגירה של חלון ה-Modal
  const [isContactOpen, setIsContactOpen] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitSuccessful },
    reset,
  } = useForm<IContactInput>();

  const onSubmit: SubmitHandler<IContactInput> = (data) => {
    console.log('נתוני הטופס שנשלחו:', data);
    reset();
    // ניתן לסגור את החלון לאחר מספר שניות או להשאיר פתוח להודעת הצלחה
  };

  const handleOpenContact = () => setIsContactOpen(true);
  const handleCloseContact = () => setIsContactOpen(false);

  return (
    <div className="home-container">
      {/* מעבירים ל-Navbar את פונקציית הפתיחה במידה ויש שם כפתור "צור קשר" */}
      <Navbar onOpenContact={handleOpenContact} />

      {/* Hero Section */}
      <main className="home-hero">
        <div className="home-logo-container">
          <img src={logoImg} alt="Logo" className="home-logo" />
        </div>

        <div className="home-subtitle animate-text">
          <span>ה</span><span>ב</span><span>י</span><span>ת</span><span>&nbsp;</span>
          <span>ה</span><span>ש</span><span>ל</span><span>ם</span><span>&nbsp;</span>
          <span>ש</span><span>ל</span><span>&nbsp;</span>
          <span>ה</span><span>י</span><span>ל</span><span>ד</span><span>י</span><span>ם</span><span>.</span>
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
                <div className="image-placeholder">תמונה 1</div>
                <div className="card-front-title">תמיכה חומרית וציוד</div>
              </div>
              <div className="flip-card-back">
                <p className="card-back-text">
                  דואגים לכל הצרכים הפיזיים: מארוחות חמות וביגוד איכותי ועד למשחקים ומתנות שמשמחות את הלב.
                </p>
              </div>
            </div>
          </div>

          {/* כרטיס 2 */}
          <div className="flip-card">
            <div className="flip-card-inner">
              <div className="flip-card-front">
                <div className="image-placeholder">תמונה 2</div>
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
                <div className="image-placeholder">תמונה 3</div>
                <div className="card-front-title">פעילויות וימי כיף</div>
              </div>
              <div className="flip-card-back">
                <p className="card-back-text">
                  מארגנים ימי שיא, סדנאות חווייתיות ואירועים מיוחדים כדי להעניק לילדים רגעים של שמחה וגיבוש.
                </p>
              </div>
            </div>
          </div>

          {/* כרטיס 4 */}
          <div className="flip-card">
            <div className="flip-card-inner">
              <div className="flip-card-front">
                <div className="image-placeholder">תמונה 4</div>
                <div className="card-front-title">סיוע לימודי</div>
              </div>
              <div className="flip-card-back">
                <p className="card-back-text">
                  מערך עזרה בהכנת שיעורי בית, תגבורים לימודיים והכנה למבחנים כדי להבטיח הצלחה וביטחון עצמי.
                </p>
              </div>
            </div>
          </div>

          {/* כרטיס 5 */}
          <div className="flip-card">
            <div className="flip-card-inner">
              <div className="flip-card-front">
                <div className="image-placeholder">תמונה 5</div>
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
                <div className="image-placeholder">תמונה 6</div>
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
      <section id="gallery" className="gallery-section">
        <h2 className="gallery-title">העמותה בפעילות</h2>
        <div className="gallery-grid">
          <div className="gallery-item"><div className="gallery-image-placeholder">תמונה 1</div></div>
          <div className="gallery-item"><div className="gallery-image-placeholder">תמונה 2</div></div>
          <div className="gallery-item"><div className="gallery-image-placeholder">תמונה 3</div></div>
          <div className="gallery-item"><div className="gallery-image-placeholder">תמונה 4</div></div>
          <div className="gallery-item"><div className="gallery-image-placeholder">תמונה 5</div></div>
          <div className="gallery-item"><div className="gallery-image-placeholder">תמונה 6</div></div>
          <div className="gallery-item"><div className="gallery-image-placeholder">תמונה 7</div></div>
          <div className="gallery-item"><div className="gallery-image-placeholder">תמונה 8</div></div>
          <div className="gallery-item"><div className="gallery-image-placeholder">תמונה 9</div></div>
        </div>
      </section>

      {/* section מילים מהלב */}
      <section id="words-of-kids" className="words-section">
        <h2 className="words-title"> מילים מהלב - מה שילדים מספרים:</h2>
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
            <div className="quote-author">- רבקי, בת 10</div>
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

      {/* סעיף צור קשר בתחתית הדף הראשי */}
      <section id="contact" className="contact-section">
        <button className="open-contact-btn" onClick={handleOpenContact}>
          לחץ כאן ליצירת קשר
        </button>
      </section>

      {/* חלון קופץ (Modal) מעל הדף */}
      {isContactOpen && (
        <div className="modal-overlay" onClick={handleCloseContact}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={handleCloseContact}>
              &times;
            </button>

            <h2 className="contact-title">לכל שאלה מוזמנים ליצור איתנו קשר</h2>
            <p className="contact-subtitle">
              אנחנו כאן לכל פנייה, שרבוט או מחשבה. נשמח לחזור אליכם בהקדם!
            </p>

            {isSubmitSuccessful && (
              <div className="success-message">
                הודעתך נשלחה בהצלחה! נחזור אליך בהקדם.
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="contact-form" noValidate>
              <div className="form-group">
                <label htmlFor="fullName">שם מלא</label>
                <input
                  id="fullName"
                  type="text"
                  placeholder="הכנס שם מלא"
                  {...register('fullName', { required: 'שדה חובה' })}
                  className={errors.fullName ? 'input-error' : ''}
                />
                {errors.fullName && <span className="error-msg">{errors.fullName.message}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="email">דוא"ל</label>
                <input
                  id="email"
                  type="email"
                  placeholder="example@domain.com"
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
                <label htmlFor="phone">מספר טלפון</label>
                <input
                  id="phone"
                  type="tel"
                  placeholder="050-0000000"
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
                <label htmlFor="message">הודעה</label>
                <textarea
                  id="message"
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
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;