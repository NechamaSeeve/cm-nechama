import { SbBlokData, storyblokEditable } from "@storyblok/react";

export function withVisualEditor<T>(Component: React.FC<T>) {
  const WrappedComponent = (props: T & SbBlokData) => {
    const { _editable, _uid, component } = props;

    if (!_editable || !_uid || !component) return <Component {...props} key={component + "-" + _uid} />;

    return <Component {...storyblokEditable({ _editable, _uid, component })} {...props} key={component + "-" + _uid} />;
  };

  WrappedComponent.displayName = `withVisualEditor(${Component.displayName || Component.name || "Component"})`;

  return WrappedComponent;
}
