import ButtonPlus from "./UI/ButtonPlus/ButtonPlus";

export default function CardModulWindow({
  id,
  imageUrl,
  title,
  description,
  price,
  type,
  setModulWindowOpen,
}) {
  const newItem = { id, imageUrl, title, description, price, type };

  return (
    <div
      onClick={() => {
        setModulWindowOpen(false);
      }}
      className="modul__bg"
    >
      <div
        onClick={() => {
          setModulWindowOpen(false);
        }}
        className="modul__block"
      >
        <div className="catalog__card-img-inner">
          <img
            src={imageUrl}
            alt="furniture image"
            className="catalog__card-img"
          />
        </div>
        <div className="catalog__card-info-block">
          <h3 className="catalog__card-title">{title}</h3>
          <div className="catalog__card-description">{description}</div>
        </div>
        <div className="catalog__card-footer">
          <div className="catalog__card-price">{price} ₴</div>
          <ButtonPlus newItem={newItem} />
        </div>
      </div>
    </div>
  );
}
