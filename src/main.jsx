// Kloe Gaye portfolio - app entry.
//
// React and ReactDOM are loaded as classic <script> tags in index.html
// BEFORE this module, so they're available as globals. Vite compiles the
// JSX with the classic runtime (React.createElement).
//
// The homepage has its own light, minimal look (src/home.css) and doesn't
// use the dark design-system components that the other pages use.

import './ds/tokens/fonts.css';
import '@fontsource-variable/newsreader/opsz.css';
import '@fontsource-variable/newsreader/opsz-italic.css';
import './home.css';
import { Home } from './home/Home.jsx';

ReactDOM.createRoot(document.getElementById('root')).render(<Home />);
