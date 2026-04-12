import { ArrowRight } from 'lucide-react';
import { Button } from './ui/button';

function Footer() {
  return (
    <footer className="bg-pink-100 w-full mt-auto pb-20">   {/* ← added good bottom padding */}
      <div className="max-w-7xl mx-auto px-6 lg:px-20">

        {/* Main content grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-x-12 gap-y-16 pt-20 pb-16">

          {/* Column 1 */}
          <div>
            <p className="font-adobe-garamond-pro mb-8 text-lg">Company</p>
            <div className="space-y-4">

              <a href="" className="block">
                <p className="font-generalSans font-bold text-sm">About Us</p>
              </a>

              <a href="" className="block">
                <p className="font-generalSans font-bold text-sm">Wholesale</p>

              </a>

              <a href="" className="block">
                <p className="font-generalSans font-bold text-sm">Contact</p>

              </a>

            </div>
          </div>

          {/* Column 2 */}
          <div>
            <a href="/products">
            <p className="font-adobe-garamond-pro mb-8 text-lg">Shop</p>
            </a>
            <div className="space-y-4">
              <a href="/products" className="block">
              <p className="font-generalSans font-bold text-sm">Lip Balms</p>
                
              </a>
              <a href="/products" className="block">

              <p className="font-generalSans font-bold text-sm">Lip Glosses</p>
              </a>
              <a href="/products" className="block">

              <p className="font-generalSans font-bold text-sm">Best Sellers</p>
              </a>
              <a href="/products" className="block">
              <p className="font-generalSans font-bold text-sm">New Arrivals</p>

              </a>
            </div>
          </div>

          {/* Column 3 */}
          <div>
            <a href="/contact-us">


            <p className="font-adobe-garamond-pro mb-8 text-lg">Support</p>
            </a>
            <div className="space-y-4">
              <a href="" className="block">
              <p className="font-generalSans font-bold text-sm">FAQs</p>
                
              </a>
              <a href="" className="block">
              <p className="font-generalSans font-bold text-sm">Shipping</p>

              </a>
              <a href="" className="block">
              <p className="font-generalSans font-bold text-sm">Returns</p>

              </a>
              <a  href="/contact-us"className="block">
              <p className="font-generalSans font-bold text-sm">Contact us</p>

              </a>

            </div>
          </div>

          {/* Newsletter Column */}
          <div className="md:col-span-1 flex flex-col w-96">
            <p className="font-adobe-garamond-pro mb-8 text-lg">Keep In Touch</p>
            <p className="font-generalSans font-bold text-sm max-w-xs mb-8">
              Leave your email to become a member of our community, for inspiring wonder, openness, and possibility through the world of beauty.
            </p>
            <div className="flex items-center border-b  border-black">

            <input
              type="email"
              placeholder={`Enter your email` }
              className=" bg-transparent w-full pb-4 font-generalSans font-bold text-sm focus:outline-none placeholder:text-gray-400"
            />

            <Button className='bg-transparent hover:bg-transparent cursor-pointer'>
              <ArrowRight size={18} className='text-pink-900'></ArrowRight>
            </Button>
            </div>

            
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-pink-200 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs font-generalSans font-bold">2026 ® All Rights Reserved</p>

          <p className="text-7xl md:text-8xl font-panchang text-pink-900">Tedd</p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;