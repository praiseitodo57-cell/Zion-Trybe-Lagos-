import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-zion-dark text-zion-off-white py-12">
      <div className="container mx-auto px-6 text-center">
        <img src="https://res.cloudinary.com/drwlwrkbd/image/upload/v1762180838/Zion_logo_xwifuo.jpg" alt="Zion Trybe Logo" className="h-20 mx-auto mb-4 rounded-xl" />
        <p className="mb-4">20, Adewusi St, Fadeyi, Ikorodu Road, Lagos</p>
        <p className="mb-4">(123) 456-7890 | connect@ziontrybe.org</p>
        <div className="flex justify-center space-x-6 mb-8">
          <a href="#" className="hover:text-zion-gold transition-colors duration-300">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" /></svg>
          </a>
          <a href="#" className="hover:text-zion-gold transition-colors duration-300">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.71v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" /></svg>
          </a>
          <a href="#" className="hover:text-zion-gold transition-colors duration-300">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.024.06 1.378.06 3.808s-.012 2.784-.06 3.808c-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.024.048-1.378.06-3.808.06s-2.784-.013-3.808-.06c-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.048-1.024-.06-1.378-.06-3.808s.012-2.784.06-3.808c.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 016.345 2.525c.636-.247 1.363.416 2.427-.465C9.793 2.013 10.147 2 12.315 2zm-1.161 2.873a.872.872 0 10-1.742 0 .872.872 0 001.742 0zm5.458 1.408a1.875 1.875 0 100 3.75 1.875 1.875 0 000-3.75zM12 7.188a4.812 4.812 0 100 9.624 4.812 4.812 0 000-9.624zM12 15a3 3 0 110-6 3 3 0 010 6z" clipRule="evenodd" /></svg>
          </a>
        </div>
        <div className="border-t border-gray-700 pt-8">
          <p>&copy; {new Date().getFullYear()} Zion Trybe. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;