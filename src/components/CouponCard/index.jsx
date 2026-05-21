import "./index.css";

function CouponCard(props) {
  return (
    <div className="coupon-card">

      <div>
        <h4>{props.title}</h4>
        <p>{props.description}</p>
      </div>

      <input
        type="radio"
        checked={props.active}
        readOnly
      />

    </div>
  );
}

export default CouponCard;