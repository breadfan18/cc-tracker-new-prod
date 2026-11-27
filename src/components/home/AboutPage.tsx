import { Link } from "react-router-dom";
import { Card } from "react-bootstrap";
import { useSelector } from "react-redux";
import { MainReduxState } from "../../types/redux";

const FEATURES = [
  {
    title: "Cards",
    path: "/cards",
    description:
      "Track every credit card application: issuer, card, cardholder, credit line, annual fee, signup bonus and its progress. Mark favorites and filter by cardholder.",
  },
  {
    title: "5/24",
    path: "/524",
    description:
      "See where each cardholder stands on the Chase 5/24 rule, based on the cards you've opened in the last 24 months.",
  },
  {
    title: "Loyalty",
    path: "/loyalty-accounts",
    description:
      "Keep airline, hotel and other loyalty accounts in one place: member IDs, logins, balances and expiration dates, with warnings before rewards expire.",
  },
  {
    title: "Card Holders",
    path: "/card-holders",
    description:
      "Manage the people whose cards and accounts you track, so everything can be grouped and filtered by person.",
  },
  {
    title: "Referrals",
    path: "/referrals",
    description:
      "Record the referral links and bonuses for your cards so you always know what's available to share or earn.",
  },
];

const EXTRAS = [
  "Reminders for upcoming annual fees, spend deadlines and expiring rewards",
  "Light and dark themes",
  "Layouts designed for both desktop and mobile",
];

export default function AboutPage() {
  const theme = useSelector((state: MainReduxState) => state.theme);

  return (
    <div className="aboutContainer">
      <h2 className="sectionHeaders">About</h2>
      <p className="homePageText">
        A personal tracker for credit card applications, bonuses and rewards.
        Here's what you can do with it:
      </p>
      <div className="row g-3 mb-4">
        {FEATURES.map((feature) => (
          <div className="col-12 col-md-6 col-xl-4" key={feature.title}>
            <Card
              className={`h-100 ${theme === "dark" ? "bg-dark text-light" : ""}`}
            >
              <Card.Body>
                <Card.Title className="aboutCardTitle">
                  <Link to={feature.path}>{feature.title}</Link>
                </Card.Title>
                <Card.Text>{feature.description}</Card.Text>
              </Card.Body>
            </Card>
          </div>
        ))}
      </div>
      <ul className="homePageText aboutExtras">
        {EXTRAS.map((extra) => (
          <li key={extra}>{extra}</li>
        ))}
      </ul>
      <Link to="/" className="btn btn-primary">
        Back to home
      </Link>
    </div>
  );
}
