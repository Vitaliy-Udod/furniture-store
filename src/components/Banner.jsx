export default function Banner({ title, subtitle, imageUrl }) {
  return (
    <div className="block">
      <img src={imageUrl} alt="baner image" className="block__img" />
      <div className="block__info-bg">
        <div className="block__info">
          <h3 className="block__title">
            {title.mainText} <span>{title.accentText}</span>
          </h3>
          <p className="block__text">
            {subtitle.mainText} <span>{subtitle.accentText}</span>
          </p>
        </div>
      </div>
    </div>
  );
}
