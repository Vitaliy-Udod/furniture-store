const aboutList = [
  { imageUrl: "images/chair-1.webp", title: "Extra", brendCountry: "Italy" },
  { imageUrl: "images/table-1.webp", title: "Oak", brendCountry: "France" },
  {
    imageUrl: "images/sofa-1.webp",
    title: "Comfortable",
    brendCountry: "Brazil",
  },
  {
    imageUrl: "images/sofa-2.webp",
    title: "Extra",
    brendCountry: "Japan",
  },
];

export default function AboutUs() {
  return (
    <section className="about-us section-block">
      <div className="container">
        <h2 className="section-title">About us</h2>
        <p className="about-us__text">
          Furniture Line is a modern company that harmoniously organizes comfort
          in your home. We are representatives of over 30 of the best furniture
          manufacturers among which:
        </p>
        <div className="about-us__cards">
          {aboutList.map((item, index) => (
            <div key={index} className="about-us__card">
              <img
                className="about-us__card-img"
                src={item.imageUrl}
                alt="furniture"
              />
              <div className="about-us__card-title-bg">
                <div className="about-us__card-info-inner">
                  <h4 className="about-us__card-title">{item.title}</h4>
                  <span className="about-us__card-country">
                    {item.brendCountry}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
