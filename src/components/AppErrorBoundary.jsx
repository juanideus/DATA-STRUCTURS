import React from 'react';
import { AlertTriangle, Home, RotateCcw } from 'lucide-react';
import { seoPath } from '../seo.js';

export default class AppErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, information) {
    console.error('DSA Lab no pudo completar la vista.', error, information);
  }

  goHome = () => {
    window.history.replaceState({ dsaLab: 'welcome' }, '', seoPath(null, document.documentElement.lang));
    window.location.reload();
  };

  render() {
    if (!this.state.hasError) return this.props.children;
    const en = document.documentElement.lang === 'en';

    return <main className="app-error-screen">
      <section>
        <span><AlertTriangle size={28}/></span>
        <small>{en ? 'Safe recovery' : 'Recuperación segura'}</small>
        <h1>{en ? 'We couldn’t display this section' : 'No pudimos mostrar esta sección'}</h1>
        <p>{en ? 'Try reloading this page or returning to the home page to explore another topic.' : 'Tu navegador y el resto de DSA Lab siguen funcionando. Puedes intentar recargar o regresar a la bienvenida.'}</p>
        <div>
          <button type="button" onClick={()=>window.location.reload()}><RotateCcw size={17}/> {en ? 'Reload page' : 'Recargar página'}</button>
          <button type="button" onClick={this.goHome}><Home size={17}/> {en ? 'Go home' : 'Ir a la bienvenida'}</button>
        </div>
      </section>
    </main>;
  }
}
