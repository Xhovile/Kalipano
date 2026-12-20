import InteriorPage from "@/components/shared/InteriorPage";
import Icon from "@/components/shared/Icon";
import RotatingImages from "@/components/shared/RotatingImages";
import { experiences } from "@/data/experiences";

export default function ExperiencesPage() {
  return (
    <InteriorPage
      eyebrow="DISCOVER DOWA"
      title="Make room for experiences."
      intro="Enjoy the waterside setting, explore the countryside and discover the experiences around Kalipano."
    >
      <div className="experience-grid">
        {experiences.map((item) => (
          <article className={"experience-card " + item.className} key={item.number}>
            {item.images && item.images.length > 1
              ? <RotatingImages images={item.images} alt={item.title} />
              : <img src={item.image} alt="" />}
            <div className="experience-overlay" />
            <div className="experience-card-top">
              <span>{item.number}</span>
              <span className="experience-icon"><Icon name={item.icon} size={22} /></span>
            </div>
            <div className="experience-card-copy">
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <a href="/reservations">Enquire <Icon name="arrow" size={16} /></a>
            </div>
          </article>
        ))}
      </div>
    </InteriorPage>
  );
}
