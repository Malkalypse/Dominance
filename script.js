const dom = Dominance;
const playground = dom.byId( 'playground' );
const initialPlaygroundHTML = playground.innerHTML;

let offHandlerRef = null;
let unsubscribeDelegate = null;
let customEventCleanup = null;

const log = ( method, ...args ) => {
	console.log( `[dom.${method}]`, ...args );
};

const setupCustomListener = () => {
	if( customEventCleanup ) customEventCleanup();
	const targetBtn = dom.byId( 'event-target-btn' );
	customEventCleanup = dom.on( targetBtn, 'dominance:ping', e => {
		console.log( '[CustomEvent dominance:ping received]', e.detail );
		dom.setText( targetBtn, `Received ping: ${e.detail.timestamp}` );
	} );
};

const namedClickHandler = e => {
	console.log( '[on/off handler] #event-target-btn clicked!', e.type );
};

const actions = {

	// #region 1. Basic Lookup
	byId: () => {
		log( 'byId', dom.byId( 'target-box' ) );
	},

	get: () => {
		log( 'get', dom.get( '#demo-list .active', playground ) );
	},

	getSafe: () => {
		log( 'getSafe (valid)', dom.getSafe( '#target-box' ) );
		log( 'getSafe (invalid selector)', dom.getSafe( 'div[invalid===' ) );
	},

	getAll: () => {
		log( 'getAll', dom.getAll( '#demo-list li' ) );
	},

	getAllSafe: () => {
		log( 'getAllSafe (valid)', dom.getAllSafe( '.box', playground ) );
		log( 'getAllSafe (invalid selector)', dom.getAllSafe( '>>bad<<' ) );
	},

	existsId: () => {
		log( 'existsId( "target-box" )', dom.existsId( 'target-box' ) );
		log( 'existsId( "non-existent" )', dom.existsId( 'non-existent' ) );
	},

	existsSelector: () => {
		log( 'existsSelector(".list-item.active")', dom.existsSelector( '.list-item.active' ) );
		log( 'existsSelector(".nope")', dom.existsSelector( '.nope' ) );
	},

	// #region 2. Traversal
	parent: () => {
		log( 'parent(#middle-item)', dom.parent( dom.byId( 'middle-item' ) ) );
	},

	closest: () => {
		log( 'closest(#middle-item, ".box")', dom.closest( dom.byId( 'middle-item' ), '.box' ) );
	},

	ancestors: () => {
		log( 'ancestors(#middle-item)', dom.ancestors( dom.byId( 'middle-item' ) ) );
	},
	children: () => {
		log( 'children(#demo-list)', dom.children( dom.byId( 'demo-list' ) ) );
	},
	siblings: () => {
		log( 'siblings(#middle-item)', dom.siblings( dom.byId( 'middle-item' ) ) );
	},
	next: () => {
		log( 'next(#middle-item)', dom.next( dom.byId( 'middle-item' ) ) );
	},
	prev: () => {
		log( 'prev(#middle-item)', dom.prev( dom.byId( 'middle-item' ) ) );
	},
	index: () => {
		log( 'index(#middle-item)', dom.index( dom.byId( 'middle-item' ) ) );
	},

	// #region 3. Element Inspection
	getTagName: () => {
		log( 'getTagName(#demo-list)', dom.getTagName( dom.byId( 'demo-list' ) ) );
	},
	isElement: () => {
		log( 'isElement(#target-box)', dom.isElement( dom.byId( 'target-box' ) ) );
		log( 'isElement(document)', dom.isElement( document ) );
	},
	matches: () => {
		log( 'matches(#middle-item, "li.active")', dom.matches( dom.byId( 'middle-item' ), 'li.active' ) );
	},
	contains: () => {
		const list = dom.byId( 'demo-list' );
		const item = dom.byId( 'middle-item' );
		log( 'contains(#demo-list, #middle-item)', dom.contains( list, item ) );
	},
	isVisible: () => {
		log( 'isVisible(#target-box)', dom.isVisible( dom.byId( 'target-box' ) ) );
	},
	isInViewport: () => {
		log( 'isInViewport(#target-box)', dom.isInViewport( dom.byId( 'target-box' ) ) );
		log( 'isInViewport(#scroll-destination, false)', dom.isInViewport( dom.byId( 'scroll-destination' ), false ) );
	},
	getFocusable: () => {
		log( 'getFocusable(#playground)', dom.getFocusable( playground ) );
	},

	// #region 4. Classes, Attributes & Data
	addClass: () => {
		dom.addClass( dom.byId( 'target-box' ), 'highlight', 'extra-class' );
	},
	removeClass: () => {
		dom.removeClass( dom.byId( 'target-box' ), 'highlight', 'alt-highlight' );
	},
	toggleClass: () => {
		dom.toggleClass( dom.byId( 'target-box' ), 'alt-highlight' );
	},
	hasClass: () => {
		log( 'hasClass(#target-box, "highlight")', dom.hasClass( dom.byId( 'target-box' ), 'highlight' ) );
	},
	replaceClass: () => {
		const ok = dom.replaceClass( dom.byId( 'target-box' ), 'highlight', 'alt-highlight' );
		if( !ok ) dom.replaceClass( dom.byId( 'target-box' ), 'alt-highlight', 'highlight' );
	},
	getAttr: () => {
		log( 'getAttr(#target-box, "title")', dom.getAttr( dom.byId( 'target-box' ), 'title' ) );
	},
	setAttr: () => {
		const box = dom.byId( 'target-box' );
		dom.setAttr( box, 'title', 'Updated via dom.setAttr()' );
		dom.setText( dom.byId( 'target-text' ), `Title attr is now: "${dom.getAttr( box, 'title' )}"` );
	},
	setAttrs: () => {
		const box = dom.byId( 'target-box' );
		dom.setAttrs( box, { title: 'Batch Attrs', 'aria-label': 'Demo Box', 'data-batch': 'yes' } );
		dom.setText( dom.byId( 'target-text' ), 'Applied batch attributes via setAttrs().' );
	},
	removeAttr: () => {
		const box = dom.byId( 'target-box' );
		dom.removeAttr( box, 'title', 'aria-label' );
		dom.setText( dom.byId( 'target-text' ), 'Removed title & aria-label attributes.' );
	},
	hasAttr: () => {
		log( 'hasAttr(#target-box, "title")', dom.hasAttr( dom.byId( 'target-box' ), 'title' ) );
	},
	getData: () => {
		const box = dom.byId( 'target-box' );
		log( 'getData("role")', dom.getData( box, 'role' ) );
		log( 'getData("count")', dom.getData( box, 'count' ) );
	},
	setData: () => {
		const box = dom.byId( 'target-box' );
		const nextCount = Number( dom.getData( box, 'count' ) || 0 ) + 1;
		dom.setData( box, 'count', nextCount );
		dom.setText( dom.byId( 'target-text' ), `data-count updated to ${nextCount}` );
	},

	// #region 5. Styles, Geometry & Scrolling
	getStyle: () => {
		log( 'getStyle(#target-box, "background-color")', dom.getStyle( dom.byId( 'target-box' ), 'background-color' ) );
	},
	setStyle: () => {
		dom.setStyle( dom.byId( 'target-box' ), {
			borderColor: '#38bdf8',
			borderStyle: 'solid',
			transform: 'scale(1.01)'
		} );
	},
	hide: () => {
		dom.hide( dom.byId( 'target-box' ) );
	},
	show: () => {
		dom.show( dom.byId( 'target-box' ) );
	},
	toggleDisplay: () => {
		dom.toggleDisplay( dom.byId( 'target-box' ) );
	},
	getRect: () => {
		log( 'getRect(#target-box)', dom.getRect( dom.byId( 'target-box' ) ) );
	},
	getOffset: () => {
		log( 'getOffset(#target-box)', dom.getOffset( dom.byId( 'target-box' ) ) );
	},
	scrollTo: () => {
		dom.scrollTo( dom.byId( 'scroll-destination' ), { behavior: 'smooth', block: 'center' } );
	},

	// #region 6. Content & Forms
	getText: () => {
		log( 'getText(#target-text)', dom.getText( dom.byId( 'target-text' ) ) );
	},
	setText: () => {
		dom.setText( dom.byId( 'target-text' ), 'Text replaced cleanly with setText()!' );
	},
	getHtml: () => {
		log( 'getHtml(#target-text)', dom.getHtml( dom.byId( 'target-text' ) ) );
	},
	setHtml: () => {
		dom.setHtml( dom.byId( 'target-text' ), 'Updated with <em>setHtml()</em> and <u>markup</u>!' );
	},
	clear: () => {
		dom.clear( dom.byId( 'manip-zone' ) );
	},
	getValue: () => {
		log( 'getValue(#demo-input)', dom.getValue( dom.byId( 'demo-input' ) ) );
		log( 'getValue(#demo-select)', dom.getValue( dom.byId( 'demo-select' ) ) );
		log( 'getValue(#demo-checkbox)', dom.getValue( dom.byId( 'demo-checkbox' ) ) );
	},
	setValue: () => {
		dom.setValue( dom.byId( 'demo-input' ), 'dominance_user' );
		dom.setValue( dom.byId( 'demo-select' ), ['js', 'ui'] );
		dom.setValue( dom.byId( 'demo-checkbox' ), false );
	},
	serializeForm: () => {
		log( 'serializeForm(#demo-form)', dom.serializeForm( dom.byId( 'demo-form' ) ) );
	},

	// #region 7. DOM Manipulation
	create: () => {
		const el = dom.create( 'highlight', null, 'Created via dom.create()', 'div' );
		dom.setStyle( el, { padding: '6px', marginTop: '6px', borderRadius: '4px' } );
		dom.append( dom.byId( 'manip-zone' ), el );
	},
	build: () => {
		const card = dom.build( 'div', {
			className: 'alt-highlight',
			style: { padding: '8px', marginTop: '6px' },
			children: [
				dom.build( 'strong', { text: 'Built with dom.build() ' } ),
				dom.build( 'span', { text: '(click me!)' } )
			],
			events: {
				click: () => alert( 'Clicked element created by dom.build()!' )
			}
		} );
		dom.append( dom.byId( 'manip-zone' ), card );
	},
	fromHtml: () => {
		const el = dom.fromHtml( '<div style="margin-top:6px;padding:6px;background:#0f766e;border-radius:4px;">Parsed via <b>fromHtml()</b></div>' );
		dom.append( dom.byId( 'manip-zone' ), el );
	},
	append: () => {
		const zone = dom.byId( 'manip-zone' );
		dom.append( zone, dom.create( null, null, 'Appended item', 'div' ) );
	},
	prepend: () => {
		const zone = dom.byId( 'manip-zone' );
		dom.prepend( zone, dom.create( null, null, 'Prepended item', 'div' ) );
	},
	insertBefore: () => {
		const anchor = dom.byId( 'manip-anchor' );
		dom.insertBefore( dom.create( null, null, 'Inserted BEFORE #manip-anchor', 'div' ), anchor );
	},
	insertAfter: () => {
		const anchor = dom.byId( 'manip-anchor' );
		dom.insertAfter( dom.create( null, null, 'Inserted AFTER #manip-anchor', 'div' ), anchor );
	},
	replace: () => {
		const anchor = dom.byId( 'manip-anchor' );
		const replacement = dom.create( 'highlight', 'manip-anchor', 'Replaced #manip-anchor!', 'div' );
		dom.setStyle( replacement, { padding: '6px', borderRadius: '4px' } );
		dom.replace( anchor, replacement );
	},
	wrap: () => {
		const anchor = dom.byId( 'manip-anchor' );
		if( anchor && !anchor.parentElement.classList.contains( 'wrapped-shell' ) ) {
			dom.wrap( anchor, dom.create( 'wrapped-shell' ) );
		}
	},
	unwrap: () => {
		const shell = dom.get( '.wrapped-shell', playground );
		if( shell ) dom.unwrap( shell );
	},
	clone: () => {
		const anchor = dom.byId( 'manip-anchor' );
		const copy = dom.clone( anchor, true );
		if( copy ) {
			copy.removeAttribute( 'id' );
			dom.setText( copy, 'Cloned #manip-anchor' );
			dom.append( dom.byId( 'manip-zone' ), copy );
		}
	},
	remove: () => {
		dom.remove( dom.byId( 'manip-anchor' ) );
	},
	removeAll: () => {
		dom.removeAll( '.removable', playground );
	},

	// #region 8. Events & Lifecycle
	on: () => {
		const btn = dom.byId( 'event-target-btn' );
		if( !offHandlerRef ) {
			offHandlerRef = namedClickHandler;
			dom.on( btn, 'click', offHandlerRef );
			dom.setText( btn, 'Listener attached via on() — click me!' );
		}
	},
	once: () => {
		const btn = dom.byId( 'event-target-btn' );
		dom.once( btn, 'click', () => {
			alert( 'One-time listener fired via dom.once()!' );
		} );
		dom.setText( btn, 'One-time listener attached via once() — click me!' );
	},
	off: () => {
		const btn = dom.byId( 'event-target-btn' );
		if( offHandlerRef ) {
			dom.off( btn, 'click', offHandlerRef );
			offHandlerRef = null;
			dom.setText( btn, 'Listener removed via off()' );
		}
	},
	delegate: () => {
		const list = dom.byId( 'demo-list' );
		if( unsubscribeDelegate ) unsubscribeDelegate();
		unsubscribeDelegate = dom.delegate( list, 'li', 'click', ( e, li ) => {
			dom.toggleClass( li, 'highlight' );
			console.log( '[delegate] Clicked list item:', dom.getText( li ) );
		} );
		dom.setText( dom.byId( 'target-text' ), 'Delegation active on #demo-list — click any <li>!' );
	},
	emit: () => {
		dom.emit( dom.byId( 'event-target-btn' ), 'dominance:ping', {
			timestamp: new Date().toLocaleTimeString()
		} );
	},
	ready: () => {
		dom.ready( () => {
			log( 'ready', 'DOM is ready! Callback executed.' );
		} );
	}
};

// Wire all demo buttons using dom.delegate()
dom.delegate( document.body, 'button[data-action]', 'click', ( e, btn ) => {
	const action = dom.getData( btn, 'action' );
	if( typeof actions[action] === 'function' ) {
		actions[action]();
	}
} );

// Reset Playground button
dom.on( dom.byId( 'btn-reset' ), 'click', () => {
	if( unsubscribeDelegate ) {
		unsubscribeDelegate();
		unsubscribeDelegate = null;
	}
	offHandlerRef = null;
	playground.innerHTML = initialPlaygroundHTML;
	setupCustomListener();
	console.clear();
	console.log( '[Playground Reset]' );
} );

// Initial setup via dom.ready()
dom.ready( () => {
	setupCustomListener();
	console.log( '[dom.ready] Demo initialized.' );
} );