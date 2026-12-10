import { Component, type ReactNode } from "react";

type Props = { children: ReactNode; terugval: ReactNode };

/** Vangt fouten in een deel van de app (bv. het 3D-lichaam), zodat de rest blijft werken. */
export class Foutgrens extends Component<Props, { fout: boolean }> {
  state = { fout: false };

  static getDerivedStateFromError() {
    return { fout: true };
  }

  componentDidCatch(fout: unknown) {
    console.error("Onderdeel kon niet worden getoond:", fout);
  }

  render() {
    return this.state.fout ? this.props.terugval : this.props.children;
  }
}
