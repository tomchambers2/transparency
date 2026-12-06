var Transparency = window.Transparency = Ember.Application.create();

/* Order and include as you please. */
require('scripts/controllers/*');
require('scripts/store');
require('scripts/models/*');
require('scripts/routes/*');
require('scripts/components/*');
require('scripts/views/*');
require('scripts/router');

window.onload = function() {
	document.getElementById('heartbeat-video').playbackRate = 1.52;
	$('location-button').click(function() {
		$('heartbeat').css('display','block');
		$('map').css('display','none');
	});
	$('heartbeat-button').click(function() {
		$('heartbeat').css('display','none');
		$('map').css('display','block');
	});
};