// The offset second ink is drawn from data-text by CSS, so the words exist once in the DOM.
const Overprint = ({ children }: { children: string }) => (
  <span className="overprint" data-text={children}>
    {children}
  </span>
);

export default Overprint;
