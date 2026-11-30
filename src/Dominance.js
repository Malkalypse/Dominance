// Utility class for querying, traversing, inspecting, styling, and manipulating the HTML DOM
class Dominance {

	// #region Basic Lookup
	/** Get element by ID */
	static byId( id ) {
		return document.getElementById( id );
	}

	/** Get first element matching a selector within an optional root */
	static get( selector, root = document ) {
		return root?.querySelector( selector ) ?? null;
	}

	/** Get first element matching a selector, or return null on invalid selector */
	static getSafe( selector, root = document ) {
		try {
			return this.get( selector, root );
		} catch {
			return null;
		}
	}

	/** Get all elements matching a selector within an optional root */
	static getAll( selector, root = document ) {
		return root ? [...root.querySelectorAll( selector )] : [];
	}

	/** Get all elements matching a selector, or return empty array */
	static getAllSafe( selector, root = document ) {
		try {
			return this.getAll( selector, root );
		} catch {
			return []; // fail gracefully for invalid selectors
		}
	}

	/** Check if an element exists by ID */
	static existsId( id ) {
		return !!document.getElementById( id );
	}

	/** Check if at least one element matches a selector */
	static existsSelector( selector, root = document ) {
		return !!this.getSafe( selector, root );
	}
	// #endregion Basic Lookup

	// #region Traversal
	/** Get parent element */
	static parent( el ) {
		return el?.parentElement ?? null;
	}

	/** Get closest ancestor (or self) matching a selector */
	static closest( el, selector ) {
		return el?.closest?.( selector ) ?? null;
	}

	/** Get all ancestor elements, optionally filtered by a selector */
	static ancestors( el, selector = null ) {
		const list = [];
		let curr = el?.parentElement;

		while( curr ) {
			if( !selector || curr.matches( selector ) ) {
				list.push( curr );
			}
			curr = curr.parentElement;
		}

		return list;
	}

	/** Get direct child elements, optionally filtered by a selector */
	static children( el, selector = null ) {
		if( !el ) return [];
		const kids = [...el.children];
		return selector ? kids.filter( child => child.matches( selector ) ) : kids;
	}

	/** Get sibling elements, optionally filtered by a selector */
	static siblings( el, selector = null ) {
		if( !el?.parentElement ) return [];
		return [...el.parentElement.children].filter(
			child => child !== el && ( !selector || child.matches( selector ) )
		);
	}

	/** Get next sibling element (optionally matching a selector) */
	static next( el, selector = null ) {
		let curr = el?.nextElementSibling ?? null;
		while( curr && selector && !curr.matches( selector ) ) {
			curr = curr.nextElementSibling;
		}
		return curr;
	}

	/** Get previous sibling element (optionally matching a selector) */
	static prev( el, selector = null ) {
		let curr = el?.previousElementSibling ?? null;
		while( curr && selector && !curr.matches( selector ) ) {
			curr = curr.previousElementSibling;
		}
		return curr;
	}

	/** Get index of element among its sibling elements */
	static index( el ) {
		if( !el?.parentElement ) return -1;
		return [...el.parentElement.children].indexOf( el );
	}
	// #endregion Traversal

	// #region Element Inspection
	/** Get element tag name in lowercase */
	static getTagName( el ) {
		return el?.tagName?.toLowerCase() ?? '';
	}

	/** Check if a value is an Element node */
	static isElement( node ) {
		return node instanceof Element;
	}

	/** Check if an element matches a CSS selector */
	static matches( el, selector ) {
		return !!el?.matches?.( selector );
	}

	/** Check if parent contains child (strictly, or same node if includeSelf) */
	static contains( parent, child, includeSelf = false ) {
		if( !parent || !child ) return false;
		return includeSelf
			? parent === child || parent.contains( child )
			: parent !== child && parent.contains( child );
	}

	/** Check if an element is currently visible in layout/styles */
	static isVisible( el ) {
		if( !el ) return false;
		if( typeof el.checkVisibility === 'function' ) {
			return el.checkVisibility( { checkOpacity: true, checkVisibilityCSS: true } );
		}
		const style = getComputedStyle( el );
		if( style.display === 'none' || style.visibility === 'hidden' || style.opacity === '0' ) {
			return false;
		}
		return el.getClientRects().length > 0;
	}

	/** Check if element is within the viewport */
	static isInViewport( el, partially = false ) {
		if( !el ) return false;
		const rect = el.getBoundingClientRect();
		const vw = window.innerWidth || document.documentElement.clientWidth;
		const vh = window.innerHeight || document.documentElement.clientHeight;

		if( partially ) {
			return rect.bottom > 0 && rect.right > 0 && rect.top < vh && rect.left < vw;
		}
		return rect.top >= 0 && rect.left >= 0 && rect.bottom <= vh && rect.right <= vw;
	}

	/** Get all focusable elements within a root */
	static getFocusable( root = document ) {
		const selector = [
			'a[href]',
			'area[href]',
			'button:not([disabled])',
			'input:not([disabled]):not([type="hidden"])',
			'select:not([disabled])',
			'textarea:not([disabled])',
			'[tabindex]:not([tabindex="-1"])',
			'[contenteditable="true"]'
		].join( ', ' );

		return this.getAll( selector, root ).filter( el => this.isVisible( el ) );
	}
	// #endregion Element Inspection

	// #region Classes, Attributes & Data
	/** Add one or more classes to an element */
	static addClass( el, ...classes ) {
		const valid = classes.flatMap( c => String( c ).trim().split( /\s+/ ) ).filter( Boolean );
		if( el && valid.length ) el.classList.add( ...valid );
		return el;
	}

	/** Remove one or more classes from an element */
	static removeClass( el, ...classes ) {
		const valid = classes.flatMap( c => String( c ).trim().split( /\s+/ ) ).filter( Boolean );
		if( el && valid.length ) el.classList.remove( ...valid );
		return el;
	}

	/** Toggle a class on an element (with optional force boolean) */
	static toggleClass( el, className, force ) {
		if( !el || !className ) return false;
		return el.classList.toggle( className, force );
	}

	/** Check if an element has a class */
	static hasClass( el, className ) {
		return !!el?.classList?.contains( className );
	}

	/** Replace an existing class with a new class */
	static replaceClass( el, oldClass, newClass ) {
		return !!el?.classList?.replace( oldClass, newClass );
	}

	/** Get an attribute value */
	static getAttr( el, name ) {
		return el?.getAttribute( name ) ?? null;
	}

	/** Set a single attribute (removes it if value is null/undefined/false) */
	static setAttr( el, name, value ) {
		if( !el ) return el;
		if( value === null || value === undefined || value === false ) {
			el.removeAttribute( name );
		} else if( value === true ) {
			el.setAttribute( name, '' );
		} else {
			el.setAttribute( name, String( value ) );
		}
		return el;
	}

	/** Set multiple attributes from an object */
	static setAttrs( el, attrs = {} ) {
		if( !el ) return el;
		for( const [name, value] of Object.entries( attrs ) ) {
			this.setAttr( el, name, value );
		}
		return el;
	}

	/** Remove one or more attributes */
	static removeAttr( el, ...names ) {
		if( !el ) return el;
		names.forEach( name => el.removeAttribute( name ) );
		return el;
	}

	/** Check if element has an attribute */
	static hasAttr( el, name ) {
		return !!el?.hasAttribute( name );
	}

	/** Get a dataset value (camelCase key) */
	static getData( el, key ) {
		return el?.dataset?.[key];
	}

	/** Set a dataset value (camelCase key; removes if null/undefined) */
	static setData( el, key, value ) {
		if( !el ) return el;
		if( value === null || value === undefined ) {
			delete el.dataset[key];
		} else {
			el.dataset[key] = String( value );
		}
		return el;
	}
	// #endregion Classes, Attributes & Data

	// #region Styles, Geometry & Scrolling
	/** Get computed style property value */
	static getStyle( el, prop ) {
		if( !el ) return '';
		return getComputedStyle( el ).getPropertyValue( prop );
	}

	/** Set inline styles via an object or property/value pair */
	static setStyle( el, stylesOrProp, value = null ) {
		if( !el ) return el;
		if( typeof stylesOrProp === 'string' ) {
			el.style[stylesOrProp] = value ?? '';
		} else if( stylesOrProp && typeof stylesOrProp === 'object' ) {
			Object.assign( el.style, stylesOrProp );
		}
		return el;
	}

	/** Hide an element via inline display */
	static hide( el ) {
		if( el ) el.style.display = 'none';
		return el;
	}

	/** Show an element (resets display or sets provided display value) */
	static show( el, display = '' ) {
		if( el ) el.style.display = display;
		return el;
	}

	/** Toggle element visibility via inline display */
	static toggleDisplay( el, force ) {
		if( !el ) return el;
		const shouldShow = force !== undefined ? force : getComputedStyle( el ).display === 'none';
		return shouldShow ? this.show( el ) : this.hide( el );
	}

	/** Get bounding client rect */
	static getRect( el ) {
		return el?.getBoundingClientRect() ?? null;
	}

	/** Get element coordinates relative to the document */
	static getOffset( el ) {
		if( !el ) return { top: 0, left: 0 };
		const rect = el.getBoundingClientRect();
		return {
			top: rect.top + window.scrollY,
			left: rect.left + window.scrollX
		};
	}

	/** Scroll element into view */
	static scrollTo( el, options = { behavior: 'smooth', block: 'start' } ) {
		el?.scrollIntoView( options );
		return el;
	}
	// #endregion Styles, Geometry & Scrolling

	// #region Content & Forms
	/** Get text content */
	static getText( el ) {
		return el?.textContent ?? '';
	}

	/** Set text content */
	static setText( el, text ) {
		if( el ) el.textContent = text ?? '';
		return el;
	}

	/** Get innerHTML */
	static getHtml( el ) {
		return el?.innerHTML ?? '';
	}

	/** Set innerHTML */
	static setHtml( el, html ) {
		if( el ) el.innerHTML = html ?? '';
		return el;
	}

	/** Remove all child nodes from an element */
	static clear( el ) {
		if( el ) el.replaceChildren();
		return el;
	}

	/** Get value of an input, select, or textarea */
	static getValue( el ) {
		if( !el ) return null;
		if( el.type === 'checkbox' ) return el.checked;
		if( el.tagName === 'SELECT' && el.multiple ) {
			return [...el.selectedOptions].map( opt => opt.value );
		}
		return el.value;
	}

	/** Set value of an input, select, or textarea */
	static setValue( el, value ) {
		if( !el ) return el;
		if( el.type === 'checkbox' ) {
			el.checked = !!value;
		} else if( el.tagName === 'SELECT' && el.multiple && Array.isArray( value ) ) {
			const set = new Set( value.map( String ) );
			[...el.options].forEach( opt => { opt.selected = set.has( opt.value ); } );
		} else {
			el.value = value ?? '';
		}
		return el;
	}

	/** Serialize form fields into a plain object */
	static serializeForm( form ) {
		if( !form ) return {};
		const data = new FormData( form );
		const result = {};

		for( const [key, value] of data.entries() ) {
			if( key in result ) {
				if( !Array.isArray( result[key] ) ) {
					result[key] = [result[key]];
				}
				result[key].push( value );
			} else {
				result[key] = value;
			}
		}

		return result;
	}
	// #endregion Content & Forms

	// #region DOM Manipulation
	/** Create DOM element with optional attributes and text content
	 * @param {string} [className]		- Optional CSS class name
	 * @param {string} [id]				    - Optional ID attribute
	 * @param {string} [textContent]  - Optional text content
	 * @param {string} [tag]			    - Optional element tag name
	 * @returns {HTMLElement} DOM element
	 */
	static create(
		className = null, id = null,
		textContent = null, tag = 'div'
	) {
		const el = document.createElement( tag );

		if( className ) el.className = className;
		if( id ) el.id = id;
		if( textContent !== null && textContent !== undefined ) el.textContent = textContent;

		return el;
	}

	/** Create an element using a declarative options object
	 * @param {string} [tag='div']
	 * @param {Object} [options]
	 * @returns {HTMLElement}
	 */
	static build( tag = 'div', options = {} ) {
		const el = document.createElement( tag );
		const {
			className, id, text, html,
			attrs, data, style, children, events
		} = options;

		if( className ) this.addClass( el, className );
		if( id ) el.id = id;
		if( text !== undefined ) el.textContent = text;
		else if( html !== undefined ) el.innerHTML = html;
		if( attrs ) this.setAttrs( el, attrs );
		if( data ) {
			for( const [k, v] of Object.entries( data ) ) this.setData( el, k, v );
		}
		if( style ) this.setStyle( el, style );
		if( events ) {
			for( const [evt, handler] of Object.entries( events ) ) this.on( el, evt, handler );
		}
		if( children ) {
			const list = Array.isArray( children ) ? children : [children];
			this.append( el, ...list );
		}

		return el;
	}

	/** Parse an HTML string into a single Element (first child) or DocumentFragment */
	static fromHtml( html, asFragment = false ) {
		const template = document.createElement( 'template' );
		template.innerHTML = String( html ).trim();
		return asFragment ? template.content : template.content.firstElementChild;
	}

	/** Append nodes/strings to a parent element */
	static append( parent, ...nodes ) {
		if( parent ) parent.append( ...nodes.filter( n => n !== null && n !== undefined ) );
		return parent;
	}

	/** Prepend nodes/strings to a parent element */
	static prepend( parent, ...nodes ) {
		if( parent ) parent.prepend( ...nodes.filter( n => n !== null && n !== undefined ) );
		return parent;
	}

	/** Insert a node before a reference node */
	static insertBefore( newNode, refNode ) {
		if( refNode?.parentNode && newNode ) {
			refNode.parentNode.insertBefore( newNode, refNode );
		}
		return newNode;
	}

	/** Insert a node after a reference node */
	static insertAfter( newNode, refNode ) {
		if( refNode && newNode ) {
			refNode.after( newNode );
		}
		return newNode;
	}

	/** Replace an existing node with one or more new nodes */
	static replace( oldEl, ...newNodes ) {
		if( oldEl ) oldEl.replaceWith( ...newNodes );
		return newNodes[0] ?? null;
	}

	/** Wrap an element inside a wrapper element */
	static wrap( el, wrapper ) {
		if( !el?.parentNode || !wrapper ) return el;
		el.parentNode.insertBefore( wrapper, el );
		wrapper.appendChild( el );
		return wrapper;
	}

	/** Unwrap an element's children into its parent and remove the wrapper */
	static unwrap( el ) {
		if( !el?.parentNode ) return;
		const parent = el.parentNode;
		while( el.firstChild ) {
			parent.insertBefore( el.firstChild, el );
		}
		el.remove();
	}

	/** Clone an element */
	static clone( el, deep = true ) {
		return el?.cloneNode( deep ) ?? null;
	}

	/** Remove a single element */
	static remove( el ) {
		el?.remove();
	}

	/** Remove all elements matching a selector */
	static removeAll( selector, root = document ) {
		this.getAll( selector, root ).forEach( el => el.remove() );
	}
	// #endregion DOM Manipulation

	// #region Events & Lifecycle
	/** Attach an event listener and return an unsubscribe function */
	static on( target, event, handler, options = false ) {
		if( !target ) return () => {};
		target.addEventListener( event, handler, options );
		return () => target.removeEventListener( event, handler, options );
	}

	/** Attach a one-time event listener */
	static once( target, event, handler, options = false ) {
		const opts = typeof options === 'object' ? { ...options, once: true } : { capture: !!options, once: true };
		return this.on( target, event, handler, opts );
	}

	/** Remove an event listener */
	static off( target, event, handler, options = false ) {
		target?.removeEventListener( event, handler, options );
	}

	/** Delegate an event on a parent element to descendants matching a selector */
	static delegate( parent, selector, event, handler, options = false ) {
		if( !parent ) return () => {};
		const listener = e => {
			const matched = e.target?.closest?.( selector );
			if( matched && parent.contains( matched ) ) {
				handler.call( matched, e, matched );
			}
		};
		return this.on( parent, event, listener, options );
	}

	/** Dispatch a CustomEvent from a target */
	static emit( target, eventName, detail = null, options = {} ) {
		if( !target ) return false;
		const event = new CustomEvent( eventName, {
			bubbles: true,
			cancelable: true,
			...options,
			detail
		} );
		return target.dispatchEvent( event );
	}

	/** Run a callback when the DOM is ready */
	static ready( fn ) {
		if( document.readyState === 'loading' ) {
			document.addEventListener( 'DOMContentLoaded', fn, { once: true } );
		} else {
			fn();
		}
	}
	// #endregion Events & Lifecycle
}

const dom = Dominance;