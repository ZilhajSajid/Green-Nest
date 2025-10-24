const Footer = () => (
  <footer className="bg-gray-100 p-6 mt-8">
    <div className="container mx-auto flex justify-between">
      <div>
        <h4 className="font-bold">GreenNest</h4>
        <p>© 2025 GreenNest. All rights reserved.</p>
      </div>
      <div>
        <h5>Quick Links</h5>
        <a href="/about">About</a>
        <a href="/contact">Contact</a>
        <a href="/policy">Privacy</a>
      </div>
      <div>
        <h5>Follow</h5>
        <div className="flex gap-2">
          <a aria-label="Instagram">IG</a>
          <a aria-label="Facebook">FB</a>
          <a aria-label="Pinterest">PT</a>
        </div>
      </div>
    </div>
  </footer>
);
export default Footer;
