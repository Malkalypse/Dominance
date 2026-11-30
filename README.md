# Dominance.js

A lightweight, zero-dependency JavaScript utility class providing static methods for querying, traversing, inspecting, styling, and manipulating the HTML DOM.

## Basic Usage

Include `Dominance.js` via a `<script>` tag:

```html
<script src="src/Dominance.js"></script>
```

Use `Dominance` static methods directly:

```js
const dom = Dominance;

dom.ready( () => {
	const box = dom.byId( 'target-box' );
	dom.addClass( box, 'highlight' );

	const card = dom.build( 'div', {
		className: 'card',
		text: 'Created with Dominance',
		events: {
			click: () => console.log( 'Clicked!' )
		}
	} );

	dom.append( box, card );
} );
```

## API Overview

|||
| :--- | :--- |
| **1. Basic Lookup** |
| `byId( id )` | Look up an element via `document.getElementById`. |
| `get( selector, root = document )` | First matching element via `querySelector`. |
| `getSafe( selector, root = document )` | Safe `querySelector` returning `null` on invalid selectors. |
| `getAll( selector, root = document )` | Array of all matching elements via `querySelectorAll`. |
| `getAllSafe( selector, root = document )` | Safe `querySelectorAll` returning `[]` on invalid selectors. |
| `existsId( id )` | Check whether an element with the given ID exists. |
| `existsSelector( selector, root = document )` | Check whether any element matches the selector. |
| **2. Traversal** |
| `parent( el )` | Direct parent element. |
| `closest( el, selector )` | Closest matching ancestor (or self). |
| `ancestors( el, selector = null )` | Array of ancestor elements, optionally filtered. |
| `children( el, selector = null )` | Array of direct child elements, optionally filtered. |
| `siblings( el, selector = null )` | Array of sibling elements, optionally filtered. |
| `next( el, selector = null )` | Next sibling element (or next matching sibling). |
| `prev( el, selector = null )` | Previous sibling element (or previous matching sibling). |
| `index( el )` | Zero-based index among sibling elements. |
| **3. Element Inspection** |
| `getTagName( el )` | Lowercase tag name. |
| `isElement( node )` | Check if a node is an `Element` instance. |
| `matches( el, selector )` | Check if element matches a CSS selector. |
| `contains( parent, child, includeSelf = false )` | Check descendant containment. |
| `isVisible( el )` | Check layout and CSS visibility. |
| `isInViewport( el, partially = false )` | Check if element is inside the viewport. |
| `getFocusable( root = document )` | Array of visible, focusable elements inside a root. |
| **4. Classes, Attributes & Data** |
| `addClass( el, ...classes )` <br> `removeClass( el, ...classes )` | Add or remove one or more classes (supports space-separated strings). |
| `toggleClass( el, className, force )` <br> `hasClass( el, className )` <br> `replaceClass( el, oldClass, newClass )` | Toggle, test, or swap classes. |
| `getAttr( el, name )` <br> `setAttr( el, name, value )` <br> `setAttrs( el, attrs )` <br> `removeAttr( el, ...names )` <br> `hasAttr( el, name )` | Read, batch-write, remove, and check attributes (including boolean attributes). |
| `getData( el, key )` <br> `setData( el, key, value )` | Read and write `dataset` (`data-*`) values. |
| **5. Styles, Geometry & Scrolling** |
| `getStyle( el, prop )` | Read computed CSS property value. |
| `setStyle( el, stylesOrProp, value = null )` | Set inline styles using an object or key/value pair.
| `hide( el )` <br> `show( el, display = '' )` <br> `toggleDisplay( el, force )` | Control inline `display` visibility. |
| `getRect( el )` | Viewport-relative `DOMRect` via `getBoundingClientRect()`. |
| `getOffset( el )` | Document-relative `{ top, left }` coordinates. |
| `scrollTo( el, options )` | Smoothly scroll an element into view. |
| **6. Content & Forms** ||
| `getText( el )` <br> `setText( el, text )` | Get or set `textContent`. |
| `getHtml( el )` <br> `setHtml( el, html )` | Get or set `innerHTML`. |
| `clear( el )` | Remove all child nodes via `replaceChildren()`. |
| `getValue( el )` <br> `setValue( el, value )` | Read or update inputs, checkboxes, and `<select multiple>` elements. |
| `serializeForm( form )` | Convert `FormData` into a plain JavaScript object. |
| **7. DOM Manipulation** |
| `create( className, id, textContent, tag = 'div' )` | Quick element creation with common options. |
| `build( tag = 'div', options = {} )` | Declarative element builder supporting:<br>`className`, `id`, `text`, `html`, `attrs`, `data`, `style`, `children`, and `events`. |
| `fromHtml( html, asFragment = false )` | Parse an HTML string into an `Element` or `DocumentFragment`. |
| `append( parent, ...nodes )` <br> `prepend( parent, ...nodes )` | Insert nodes at the end or beginning of a parent. |
| `insertBefore( newNode, refNode )` <br> `insertAfter( newNode, refNode )` | Insert relative to a reference node. |
| `replace( oldEl, ...newNodes )` | Replace an element with one or more nodes. |
| `wrap( el, wrapper )` <br> `unwrap( el )` | Wrap an element in a container or unwrap its children. |
| `clone( el, deep = true )` | Clone a node (shallow or deep). |
| `remove( el )` <br> `removeAll( selector, root = document )` | Remove a single element or all matching elements. |
| **8. Events & Lifecycle** ||
| `on( target, event, handler, options )` | Attach an event listener and return an unsubscribe function. |
| `once( target, event, handler, options )` | Attach a one-time event listener. |
| `off( target, event, handler, options )` | Remove an event listener. |
| `delegate( parent, selector, event, handler, options )` | Delegated event listener returning an unsubscribe function. |
| `emit( target, eventName, detail = null, options = {} )` | Dispatch a bubbling `CustomEvent`. |
| `ready( fn )` | Execute a callback immediately if the DOM is ready, or on `DOMContentLoaded`. |

## License

This library is open-sourced software licensed under the [MIT license](http://opensource.org/licenses/MIT).