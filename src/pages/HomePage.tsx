import React from 'react';
import Navbar from '../components/Navbar';
import logoImg from '../images/logo.png';
import './stylepages/HomePage.css';

export const Home: React.FC = () => {
  return (
    <div className="home-container">
      <Navbar />

      {/* Hero Section */}
      <main className="home-hero">
        <div className="home-logo-container">
          <img
            src={logoImg}
            alt="Logo"
            className="home-logo"
          />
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
        </div>
      </section>
    </div>
  );
};

export default Home;