import "./index.css";

function Header() {
  return (
    <div className="header">

      <input
        type="text"
        placeholder="Find influencers to collaborate with"
        className="search-input"
      />

      <div className="header-right">

        <button className="upgrade-btn">
          Upgrade
        </button>

        <button className="campaign-btn">
          + Create Campaign
        </button>

        <div className="profile-circle">
          J
        </div>

      </div>

    </div>
  );
}

export default Header;