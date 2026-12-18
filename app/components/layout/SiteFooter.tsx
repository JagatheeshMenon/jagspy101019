import {footer} from '../../content/site';

export default function SiteFooter(){
 return <footer>
  <div>
   <a className="footer-brand" href="#home">{footer.brand}</a>
   <p>{footer.tagline}</p>
  </div>
  <span>© {new Date().getFullYear()} {footer.copyright}</span>
  <a href="#home">{footer.backToTop}</a>
 </footer>;
}
