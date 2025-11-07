import Link from "next/link";

const sceneData = [
  {
    id: "agra",
    tag: "प्रथम अध्याय",
    title: "आग्र्याच्या गल्लीबोळातून सुरू झालेली कुजबुज",
    summary:
      "विष्णुदास ताजमहलच्या प्रेमकथेची सांगता करत असतानाच २२ खोल्यांबद्दलचा प्रश्न त्याच्या मनात गोंधळ घालतो. इतिहासाचे सत्य समजण्याची तळमळ त्याला नव्या प्रवासाकडे ढकलते.",
    highlights: [
      "पर्यटकांच्या प्रश्नांत लपलेला विवादांचा धागा",
      "ताजमहलच्या २२ बंद खोल्यांची गूढ चर्चा",
      "प्रेमकथेतून सत्यशोधक बनण्याचा भावनिक संघर्ष"
    ]
  },
  {
    id: "research",
    tag: "द्वितीय अध्याय",
    title: "पुराव्यांच्या शोधात उजळलेले पुस्तकांचे पान",
    summary:
      "पी.एन. ओक आणि इतर इतिहासकारांचे संशोधन वाचताना विष्णुदासला तेजो महालयाच्या संकल्पनेची ओळख होते. वास्तुशिल्पातील विसंगती त्याला सत्याच्या जवळ घेऊन जातात.",
    highlights: [
      "शिवमूर्ती, कमळ वेधणाऱ्या नक्षी आणि संस्कृत शिलालेखांची नोंद",
      "जमिनीखालच्या जलनिकासीचे हिंदू मंदिरांशी साधर्म्य",
      "अख्यायिका व दस्तऐवजांचा तौलनिक अभ्यास"
    ]
  },
  {
    id: "courtroom",
    tag: "तृतीय अध्याय",
    title: "न्यायालयातील साक्ष आणि सत्याचा मूक आक्रोश",
    summary:
      "विष्णुदास न्यायालयात पुरावे सादर करताना केवळ इतिहासावर नाही तर भावनांवरही युक्तिवाद करतो. त्याचा खटला समाजाला विचार करण्यास भाग पाडतो.",
    highlights: [
      "ASI विरुद्ध माहिती अधिकार आणि पुराव्यांची मागणी",
      "इतिहासकारांची क्रॉस-चौकशी आणि पुरावे सादरीकरण",
      "सामाजिक माध्यमांतून मिळालेले समर्थन व विरोध"
    ]
  }
];

const timeline = [
  {
    year: "अध्याय १",
    title: "आग्र्यातील दिवस",
    text: "पर्यटकांच्या प्रश्नातून २२ खोल्यांचे रहस्य समोर येते आणि विष्णुदास सत्याच्या शोधात झेपावतो."
  },
  {
    year: "अध्याय २",
    title: "ग्रंथालयातील रात्री",
    text: "पी.एन. ओक यांच्या ग्रंथासह अनेक संग्रहालयीन नोंदींचा अभ्यास करत तो तेजो महालयाच्या सिद्धांताशी भेटतो."
  },
  {
    year: "अध्याय ३",
    title: "संशोधकांची भेट",
    text: "वास्तुकार, पुरातत्त्वज्ञ आणि आध्यात्मिक विद्वानांच्या मुलाखतींमधून पुरावे भेटत जातात."
  },
  {
    year: "अध्याय ४",
    title: "न्यायालयातील रणांगण",
    text: "ASI कडे उत्खननाची मागणी, २२ खोल्यांचे सर्वेक्षण व सार्वजनिक नोंदी मागण्याचा खटला दाखल होतो."
  }
];

const evidence = [
  {
    title: "वास्तुशिल्पीय तर्क",
    points: [
      "गर्भगृहासारखी मध्यकक्ष रचना आणि त्यावरील शिखरासारखे गुम्बद",
      "ज्योतिषीय दिशेप्रमाणे बांधलेली चतुर्भुज भिंती",
      "नदीकिनारी जलनिकासीचे मंदिरसदृश सुयोग्य नियोजन"
    ]
  },
  {
    title: "ऐतिहासिक संदर्भ",
    points: [
      "१६व्या शतकातील राजकीय फरमानांची संदिग्ध नोंद",
      "मुघल दरबारी लिखाणात ताजमहलच्या बांधकामाचा विलंब",
      "स्थानिक पुराणकथांमध्ये तेजो महालयाचे उल्लेख"
    ]
  },
  {
    title: "भावनिक संघर्ष",
    points: [
      "स्थानिक मार्गदर्शकांच्या उपजीविकेवर होणारा परिणाम",
      "अपरंपार प्रेमकथेचा रोमान्स आणि सत्याचा आग्रह",
      "सामाजिक माध्यमांतून पसरलेली ध्रुवीकरणाची भाषा"
    ]
  }
];

const resources = [
  {
    title: "वाचनयादी",
    description:
      "पी.एन. ओक यांचे संशोधन, ASI च्या अहवालांची तोलामोलाची तुलना, आणि तेजो महालयाशी जोडलेले जनश्रुती संग्रह."
  },
  {
    title: "मल्टिमीडिया",
    description:
      "२२ खोल्यांच्या संभाव्य रचनेचे इलस्ट्रेटिव्ह लेआउट, ताजमहालातील प्रतिमांचे annotated फोटो."
  },
  {
    title: "समाज संवाद",
    description:
      "कायदा जाणकार, इतिहासकार आणि स्थानिक समाजाचा संवाद साधणारे चर्चासत्रांचे आभासी कॅलेंडर."
  }
];

export default function Page() {
  return (
    <main>
      <section className="hero">
        <span className="hero-tagline">काल्पनिक ऐतिहासिक थ्रिलर</span>
        <h1>विष्णुदासची सत्यशोध यात्रा</h1>
        <p>
          आग्र्याच्या गजबजाटात ताजमहलची प्रेमकथा सांगणाऱ्या मार्गदर्शकाचा
          प्रवास अचानक रहस्यशोधाकडे वळतो. २२ बंद खोल्या, विस्मरणात गेलेले दस्त
          आणि न्यायालयातील आवाज — सत्यासाठी पेटलेली ही आग आता तुझ्या मानसपूर्तीसाठी
          तयार आहे.
        </p>
        <Link href="#timeline" className="cta-button">
          प्रवासाची पावले बघा →
        </Link>
      </section>

      <section className="grid" aria-labelledby="scenes-heading">
        <div className="surface">
          <div className="grid">
            <header>
              <h2 id="scenes-heading">तीन निर्णायक प्रसंग</h2>
              <p style={{ marginTop: "0.75rem", color: "var(--text-muted)" }}>
                प्रत्येक अध्यायात विष्णुदास सत्याच्या नव्या स्तराला भिडतो. प्रेम,
                दंतकथा आणि इतिहास यांची गुंफण पाहताना त्याचे विचार प्रगल्भ होत
                जातात.
              </p>
            </header>

            <div className="grid">
              {sceneData.map((scene) => (
                <article key={scene.id} className="card" id={scene.id}>
                  <span>{scene.tag}</span>
                  <h3 style={{ marginTop: "0.25rem" }}>{scene.title}</h3>
                  <p style={{ margin: "0.9rem 0", color: "var(--text-muted)" }}>
                    {scene.summary}
                  </p>
                  <ul className="list">
                    {scene.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        className="surface"
        id="timeline"
        aria-labelledby="timeline-heading"
        style={{ marginTop: "clamp(3rem, 5vw, 5rem)" }}
      >
        <header style={{ marginBottom: "2rem" }}>
          <h2 id="timeline-heading">नाट्यमय प्रवासाची समयरेषा</h2>
          <p style={{ marginTop: "0.65rem", color: "var(--text-muted)" }}>
            मार्गदर्शक ते संशोधक, आणि संशोधक ते याचिकाकर्ता — विष्णुदासच्या
            आयुष्याला आकार देणाऱ्या टप्प्यांची निवडक झलक.
          </p>
        </header>

        <div className="timeline">
          {timeline.map((step) => (
            <article key={step.year} className="timeline-item">
              <span>{step.year}</span>
              <h3>{step.title}</h3>
              <p style={{ color: "var(--text-muted)" }}>{step.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section
        className="grid"
        aria-labelledby="evidence-heading"
        style={{ marginTop: "clamp(3rem, 5vw, 5rem)" }}
      >
        <div className="surface">
          <header>
            <h2 id="evidence-heading">पुराव्यांचे तीन स्तंभ</h2>
            <p style={{ marginTop: "0.75rem", color: "var(--text-muted)" }}>
              वास्तुशिल्प, इतिहास आणि भावनांच्या संगतीत उलगडणाऱ्या संभाव्य
              पुराव्यांची झलक. कथानकात यांच्यावर आधारित संघर्ष, संवाद आणि
              आव्हाने उलगडत जातात.
            </p>
          </header>

          <div className="grid two-columns" style={{ marginTop: "2rem" }}>
            {evidence.map((item) => (
              <article key={item.title} className="card">
                <h4>{item.title}</h4>
                <ul className="list">
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        className="surface"
        aria-labelledby="narrative-heading"
        style={{ marginTop: "clamp(3rem, 5vw, 5rem)" }}
      >
        <header>
          <h2 id="narrative-heading">कथानकातील ताणतणाव</h2>
          <p style={{ marginTop: "0.8rem", color: "var(--text-muted)" }}>
            सत्य शोधताना विष्णुदासला सामोरे जाणारा वैचारिक संघर्ष आणि भावनिक
            उलथापालथ हेच कथानकाचे केंद्रबिंदू आहेत.
          </p>
        </header>

        <div className="grid two-columns" style={{ marginTop: "2rem" }}>
          <article className="card">
            <h4>न्यायालयीन दृश्य</h4>
            <p className="quote">
              “जर ताजमहल खरंच तेजो महालय असेल, तर इतिहासाला आपण काय सांगणार?
              प्रेमाच्या स्मारकाला आपण मंदिर म्हणू का?”
            </p>
            <p style={{ marginTop: "1rem", color: "var(--text-muted)" }}>
              मीडियाचा दबाव, ASI चे अधिकृत निवेदन आणि न्यायालयातील साक्षीदार
              यांच्या प्रश्नोत्तरांचा वेधक संघर्ष.
            </p>
          </article>

          <article className="card">
            <h4>सामाजिक प्रतिबिंबे</h4>
            <p style={{ color: "var(--text-muted)" }}>
              विष्णुदासच्या लढ्याने आग्र्यातील मार्गदर्शक समुदाय, पर्यटक आणि
              सामाजिक माध्यमे यांना विभाजित केले. तरुण पिढी सत्याचा शोध घेण्यासाठी
              डिजिटल मोहिमा उभारते, तर काही परंपरागत आवाज त्याला इतिहास विध्वंसक
              म्हणतात.
            </p>
          </article>
        </div>
      </section>

      <section
        className="surface"
        aria-labelledby="resources-heading"
        style={{ marginTop: "clamp(3rem, 5vw, 5rem)" }}
      >
        <header>
          <h2 id="resources-heading">कथा विकसित करण्यासाठी साधनपेटी</h2>
          <p style={{ marginTop: "0.75rem", color: "var(--text-muted)" }}>
            पटकथा, वेब अनुभव किंवा मल्टिमीडिया सादरीकरण तयार करताना उपयुक्त ठरणाऱ्या
            संसाधनांचा संक्षिप्त आढावा.
          </p>
        </header>

        <div className="grid two-columns" style={{ marginTop: "2rem" }}>
          {resources.map((resource) => (
            <article key={resource.title} className="card">
              <h4>{resource.title}</h4>
              <p style={{ color: "var(--text-muted)" }}>
                {resource.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <footer className="footer">
        <p>
          ही कहाणी काल्पनिक असून, इतिहासाच्या विविध मतप्रवाहांना समजून घेण्यासाठी
          निर्माण केली आहे. सत्याचा शोध सदैव संवादातूनच पुढे सरकतो.
        </p>
      </footer>
    </main>
  );
}
