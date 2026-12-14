/* VC Decoded - script.js
   Saahil Kapoor, IST 263 Milestone 7

   In class (lab 11 and 12) we used getElementById, innerHTML, onclick and
   style.display. Everything below builds on that. The parts I learned on my
   own are marked: classList, aria-expanded, scroll events, reading form
   values and if/else logic to score a startup and grade a quiz.
*/

/* ---------- Hamburger menu (every page) ---------- */
/* LEARNED ON MY OWN: classList.toggle adds the "open" class if it is missing
   and removes it if it is there. aria-expanded tells screen readers whether
   the menu is open. */
function toggleMenu() {
	var menu = document.getElementById('nav-menu');
	var button = document.getElementById('menu-toggle');

	menu.classList.toggle('open');
	button.classList.toggle('active');

	if (menu.classList.contains('open')) {
		button.setAttribute('aria-expanded', 'true');
	} else {
		button.setAttribute('aria-expanded', 'false');
	}
}

/* ---------- Reading progress bar and back-to-top button (every page) ---------- */
/* LEARNED ON MY OWN: window.onscroll runs every time the page scrolls. */
window.onscroll = function () {
	var scrolled = document.documentElement.scrollTop;
	var total = document.documentElement.scrollHeight - document.documentElement.clientHeight;
	var percent = 0;

	if (total > 0) {
		percent = (scrolled / total) * 100;
	}
	document.getElementById('progress-bar').style.width = percent + '%';

	// only show the back-to-top button after scrolling down a bit
	var topButton = document.getElementById('to-top');
	if (scrolled > 600) {
		topButton.classList.add('show');
	} else {
		topButton.classList.remove('show');
	}
};

/* ---------- Be the VC scorecard (How Investors Decide page) ---------- */
/* Shows the number next to each slider as it moves */
function showValue(factor) {
	var value = document.getElementById(factor).value;
	document.getElementById(factor + '-value').innerHTML = value + ' / 5';
}

/* LEARNED ON MY OWN: reads the four slider values, averages them, finds the
   weakest factor and writes a verdict into the page with innerHTML. */
function scoreStartup() {
	var team = Number(document.getElementById('team-score').value);
	var market = Number(document.getElementById('market-score').value);
	var product = Number(document.getElementById('product-score').value);
	var traction = Number(document.getElementById('traction-score').value);

	var average = (team + market + product + traction) / 4;

	// find the lowest score so we can tell the user what worried them most
	var weakest = 'team';
	var lowest = team;
	if (market < lowest) {
		weakest = 'market';
		lowest = market;
	}
	if (product < lowest) {
		weakest = 'product';
		lowest = product;
	}
	if (traction < lowest) {
		weakest = 'traction';
		lowest = traction;
	}

	var verdict = '';
	var advice = '';
	var style = '';

	if (lowest === 1) {
		verdict = 'Pass - there is a deal-breaker.';
		advice = 'You scored the ' + weakest + ' a 1. Most investors will not invest when one of the four factors looks broken, no matter how strong the others are. Remember Theranos: a great story cannot make up for a product nobody can verify.';
		style = 'verdict verdict-pass';
	} else if (average >= 4) {
		verdict = 'Invest - send the term sheet!';
		advice = 'StudyStack looks strong across the board. Before you sign, your biggest open question is still the ' + weakest + ', so that is where your due diligence should focus.';
		style = 'verdict verdict-invest';
	} else if (average >= 3) {
		verdict = 'Take a second meeting.';
		advice = 'There is something here, but you are not convinced yet. Ask the founders for proof on the ' + weakest + ' - that is the factor holding your score down.';
		style = 'verdict verdict-maybe';
	} else {
		verdict = 'Pass for now.';
		advice = 'The numbers are not there yet, especially the ' + weakest + '. Plenty of great companies got passed on early (just ask the investors who passed on Airbnb), so keep in touch with the founders.';
		style = 'verdict verdict-pass';
	}

	var result = document.getElementById('result');
	result.className = 'result ' + style;
	result.innerHTML = '<p><strong>Average score: ' + average.toFixed(2) + ' / 5</strong></p>' +
		'<p><strong>Your decision: ' + verdict + '</strong></p>' +
		'<p>' + advice + '</p>';
}

/* ---------- Quick Check quiz (Real-World Cases page) ---------- */
/* LEARNED ON MY OWN: loops through each question, finds the checked radio
   button and compares it with the right answer. */
function checkQuiz() {
	var answers = ['team', 'market', 'verify'];
	var explanations = [
		'Sequoia and Kleiner Perkins bet on two strong technical founders and a clearly better product before Google had a business model.',
		'Investors doubted that enough people would ever pay to stay in a stranger\'s home - a market-size call that turned out to be wrong.',
		'The market for blood testing was real. The problem was that nobody outside the company could check whether the technology worked.'
	];
	var score = 0;

	for (var i = 0; i < answers.length; i++) {
		var number = i + 1;
		var choices = document.getElementsByName('q' + number);
		var picked = '';

		for (var j = 0; j < choices.length; j++) {
			if (choices[j].checked) {
				picked = choices[j].value;
			}
		}

		var feedback = document.getElementById('feedback' + number);
		if (picked === answers[i]) {
			score = score + 1;
			feedback.className = 'feedback right';
			feedback.innerHTML = 'Correct! ' + explanations[i];
		} else if (picked === '') {
			feedback.className = 'feedback wrong';
			feedback.innerHTML = 'You skipped this one. ' + explanations[i];
		} else {
			feedback.className = 'feedback wrong';
			feedback.innerHTML = 'Not quite. ' + explanations[i];
		}
	}

	document.getElementById('quiz-score').innerHTML = 'You got ' + score + ' out of ' + answers.length + ' right.';
}
