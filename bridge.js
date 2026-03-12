(function(){

/* -=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-
 THE BRIDGE
-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=- */
var bridge = window.bridge = {};

/* -=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-
 Common Public Functions
-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=- */
var $ = bridge.$ = function(id) { return document.getElementById(id) };
bridge.now = function() { return Date.now() };
bridge.addClass = function( elm, name ) { elm.classList.add(name) };
bridge.remClass = function( elm, name ) { elm.classList.remove(name) };

/* -=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-
 Bridge Namespace
-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=- */
bridge.namespace = null;

/* -=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-
 Generate Meter Bars
-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=- */
var meters = [
    { icon: 'icon-earth',    dropin: 1, mboot: 4 },
    { icon: 'icon-database', dropin: 2, mboot: 3 },
    { icon: 'icon-users',    dropin: 3, mboot: 2 },
    { icon: 'icon-tree',     dropin: 4, mboot: 1 },
    { icon: 'icon-history',  dropin: 5, mboot: 5 }
];
var container = document.querySelector('.pubnub-meter-container');
meters.forEach(function(m, i) {
    container.insertAdjacentHTML('beforeend',
        '<div class="pubnub-meter dropin' + m.dropin + '">' +
        '<div class="' + m.icon + ' pubnub-meter-icon dropin' + (m.dropin+5) + '"></div>' +
        '<div class=pubnub-meter-reflect><div class=pubnub-meter-base></div>' +
        '<div class=pubnub-meter-bar-back></div>' +
        '<div class="pubnub-meter-bar mbootup' + m.mboot + '" id=pbm' + (i+1) + '></div>' +
        '<div class=pubnub-meter-bar-grid></div></div></div>');
});

/* -=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-
 System State and Audio/Visual Announcements
-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=- */
bridge.status = {};
bridge.status.element = $('pubnub-status');
bridge.status.body    = document.body;
bridge.status.message = function(message) {
    bridge.addClass( bridge.status.element, 'statuschangea' );
    setTimeout( function(){
        bridge.status.element.innerHTML = message;
    }, 500 );
    setTimeout( function(){
        bridge.remClass( bridge.status.element, 'statuschangea' );
    }, 2000 );
};
bridge.status.alert = function() {
    bridge.addClass( bridge.status.body, 'system-alert' );
};
bridge.status.allclear = function() {
    bridge.remClass( bridge.status.body, 'system-alert' );
};

})();
