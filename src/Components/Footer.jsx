import { BiLogoInstagramAlt } from "react-icons/bi";
import { FaFacebook, FaPinterest } from "react-icons/fa";
import { Link } from "react-router";

const Footer = () => (
  <footer className="bg-gray-100 p-6 mt-8">
    <div className="container mx-auto flex justify-between">
      <div>
        <h4 className="text-2xl font-bold text-green-700">🌿 GreenNest</h4>
        <p>© 2025 GreenNest. All rights reserved.</p>
      </div>
      <div>
        <h5>Quick Links</h5>
        <Link className="mr-4" to="/about">
          About
        </Link>
        <Link className="mr-4" to="https://www.facebook.com/mdzilhaj.sajid">
          Contact
        </Link>
        <Link to="https://github.com/ZilhajSajid/Green-Nest">Privacy</Link>
      </div>
      <div>
        <h5>Follow</h5>
        <div className="flex gap-2">
          <a aria-label="Instagram">
            <BiLogoInstagramAlt />
          </a>
          <a aria-label="Facebook">
            <FaFacebook />
          </a>
          <a aria-label="Pinterest">
            <FaPinterest />
          </a>
        </div>
      </div>
    </div>
  </footer>
);
export default Footer;
