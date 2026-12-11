/** Adds a per-card cursor spotlight without changing the card's layout. */
export default function CursorSpotlight({ as: Element = 'div', className = '', children, ...props }) {
  const setPointerPosition = (event) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--spotlight-x', `${event.clientX - bounds.left}px`);
    event.currentTarget.style.setProperty('--spotlight-y', `${event.clientY - bounds.top}px`);
  };

  const activateAtCenter = (event) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--spotlight-x', `${bounds.width / 2}px`);
    event.currentTarget.style.setProperty('--spotlight-y', `${bounds.height / 2}px`);
    event.currentTarget.dataset.spotlightActive = 'true';
  };

  return (
    <Element
      {...props}
      className={`event-card-spotlight ${className}`.trim()}
      onPointerEnter={(event) => {
        event.currentTarget.dataset.spotlightActive = 'true';
        setPointerPosition(event);
      }}
      onPointerMove={setPointerPosition}
      onPointerDown={(event) => {
        event.currentTarget.dataset.spotlightActive = 'true';
        setPointerPosition(event);
      }}
      onPointerLeave={(event) => {
        delete event.currentTarget.dataset.spotlightActive;
      }}
      onFocus={activateAtCenter}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          delete event.currentTarget.dataset.spotlightActive;
        }
      }}
    >
      {children}
    </Element>
  );
}
