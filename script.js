
    // DOM time or should I say DOOM time 

    // variables and stuff to check what state is on ein score etc..    
    let current_state = '';
    let current_question_index = 0;
    let score = 0;

    const start_screen = document.getElementById('start-screen')
    const quiz_screen = document.getElementById('quiz-screen')
    const result_screen = document.getElementById('result-screen')
    const start_button = document.getElementById('start-quiz')
    const dooms_card = document.getElementById('dooms-card')
    const dunes_card = document.getElementById('dunes-card')
    const restart_button = document.getElementById('restart')
    const doom_list = document.getElementById('doomslist')
    const dune_list = document.getElementById('duneslist')
    const watch_list = document.getElementById('watchlist')

    const countdown = document.getElementById('countdown')


    // variables etc for clock
    let target_date = new Date("December 18, 2026 00:00:00")
    const days = document.getElementById('days')
    const hours = document.getElementById('hours')
    const minutes = document.getElementById('minutes')
    const seconds = document.getElementById('seconds')


    // to switch the state of the screen to qiz start or end
    function start_quiz(state) { // when the quiz is started 
        console.log("Selected track: " + state);

        // hiding the other stuff while the states switch
        start_screen.classList.add('hidden')
        quiz_screen.classList.remove('hidden')
        result_screen.classList.add('hidden')


        //hiding the watchlist of movies and the count down
        
        watch_list.classList.add('hidden')
        countdown.classList.add('hidden')

        current_state = state
        current_question_index = 0
        
        function load_question() {
            const questions = quiz_data[current_state];

            const current_q = questions[current_question_index];

            document.getElementById('question-text').innerText = current_q.question;
            
            document.getElementById('progress-text').innerText = `Question ${current_question_index + 1} of ${questions.length}`

            /*progress bar fill up*/
            document.getElementById('progress-fill').style.width = `${((current_question_index + 1) / questions.length) * 100}%`
            
            const options_container = document.getElementById("options-container");
            options_container.innerHTML = '';

            current_q.options.forEach(option_text => {
                const btn = document.createElement('button');
                btn.innerText = option_text;

                //check for option/answer buttons clicked or not
                
                btn.addEventListener('click', function() {
                    options_container.querySelectorAll('button').forEach(b => b.disabled = true);
                    const is_correct = option_text === current_q.answer;
                    if (is_correct) {
                        score++;
                    }
                    //time to transition in to the answer wrong or correct 
                    setTimeout(() => {
                        btn.classList.add(is_correct ? 'correct' : 'wrong')
                    }, 100);
                    
                    // addding a time delay for the button transition to correct option or wrong 
                    setTimeout(() => {
                        current_question_index++
                        if (current_question_index < questions.length){
                            load_question()
                        }
                        else{
                            quiz_screen.classList.add('hidden')
                            result_screen.classList.remove('hidden')

                            //score  comparision
                            const result_title = document.getElementById('result-title')
                            result_title.innerText = "You scored " + score + " out of " + questions.length
                            ///custom result description 
                            const result_desc = document.getElementById('result-desc')
                            if (score === questions.length){
                                result_desc.innerText = "You have bested DOOM in the battle perhaps Arakis and all is fro you to control"
                                restart_button.classList.add('hidden')
                            }
                            else if (score <= 0){
                                result_desc.innerText = "Swallowed by Shai-Hulud! Study the sacred texts and try again."
                                restart_button.classList.remove('hidden')
                                restart_button.innerText = "Arise again earthling"
                            }
                            else{
                                result_desc.innerText = "A worthy survivor of the sands, though DOOM remains unimpressed."
                                restart_button.classList.remove('hidden')
                                restart_button.innerText = "To the sacrad scrolls! Go an relearn while you still have time consider this as a Mercy from DOOM... He awaits to challenge you again"
                            }
                        }
                    }, 1000);
                        
                    
                    //answer check and score mark
                });

                options_container.appendChild(btn);
            });
        }

        load_question()
        //function to load the nest quesiton 
    }





    // see if a button is clicked 
    start_button.addEventListener('click', function(){
        start_quiz('doom');
    });

    dooms_card.addEventListener('click', function(){
        start_quiz('doom');
    });

    dunes_card.addEventListener('click', function() {
        start_quiz('dune');
    });
    restart_button.addEventListener('click', function(){

        // hiding and showing screens after resteart button is pressed
        start_screen.classList.remove('hidden')
        quiz_screen.classList.add('hidden')
        result_screen.classList.add('hidden')
        watch_list.classList.remove('hidden')
        countdown.classList.remove('hidden')
        score = 0;
    })








    // Questions and qiuz data workins
    const quiz_data = {
        doom: [ {
            question: "What is Doctor Doom's primary nation of origin?",
            options: ["Latveria", "Symkaria", "Wakanda", "Madripoor"],
            answer: "Latveria"
        },
        {
            question: "What did loki become at the end of Loki Season 2?",
            options: ["Died", "Became a kang variant", "Master of stories and controls the timelines", "the one with the time"],
            answer: "Master of stories and controls the timelines"
        },
        {
            question: "In the Multiverse Saga, What happens an incursion?",
            options: [ "Time reverses completely", "Two universes collide", "A tmeline gets pruned", "A Nexus event resets"],
            answer: "Two universes collide"
        },
        {
            question: "What did Avengers: Endgame's time heist create instead of rewriting one straight timeline",
            options: ["A single loop", "Cosmic reset", "Branching realities", "Parallel loops"],
            answer: "Branching realities"
        },
        {
            question: "What was teh Time Variance Authority originally set up to do?",
            options: ["Prune timeline branches", "Guard the Quantum Realm", "Recruit variants", "Just monitor stuff and not interfere in anything"],
            answer: "Prune timeline branches"
        },
        {
            question: "In multiverse lore, what is a vairant",
            options: ["Alternate-universe version", "Time displaced clone", "Timeline anomaly", "Branch-born guardian"],
            answer: "Alternate-universe version"
        },
        {
            question: "What designation is commonly used for the main MCU timeline?",
            options: [ "Earth-828","Earth-10005","Earth-616", "Earth-616B"],
            answer: "Earth-616"
        },
        {
            question: "Which group of antiheroes and former operative steps into a team role ahead of Phase Six HINT: BOB's team?",
            options: [ "Midnight Sons", "Young Avengers", "Masters of Evil", "Thunderbolts*"],
            answer: "Thunderbolts*"
        },
        {
            question: "In the end credits scene of Thunderbolts* a spaceship was seen entering Earth's atmosphere which belonged to ?",
            options: ["Young Avengers", "The Fantastic Four", "Wakanda and Talokan", "X-MEN"],
            answer: "The Fantastic Four"
        }
        //more questions to add
        ],

        dune: [
            {
                question: "What is the valuable spice found on Arrakis called?",
                options: ["Melange", "Arrakis-Tea", "kardasheve", "Infinity sand"],
                answer: "Melange"
            },
            {
                question: "What is the title of the legendary male Bene Gesserit being capable of seeing across time-whom Lady Jessica tried to birth early?",
                options: [ "Lisan al-Gaib", "Kwisatz Haderach","Mahdi", "Mua'Dib"],
                answer: "Kwisatz Haderach"
                
            },
            {
                question: "What is the vocal command technique Lady Jessica and Paul use to bend others to their will?",
                options: ["The Weirding", "The Gom Jabbar", "The Litany", "The Voice"],
                answer: "The Voice"
            },
            {
                question: "Which organization completely relies on Spice Melange to safely fold space fo rinterstellar travel?",
                options: [ "Sardukar", "House Corrio", "Spacing Guild", "Bene Gesserit"],
                answer: "Spacing Guild"
            },
            {
                question: "Which prophecy-driven Fremen leader accepts Paul and Lady Jessica into his tribe at the end of Part One?",
                options: ["Duncan Idaho", "Stilgar", "Jamis",  "Liet-Kynes"],
                answer: "Stilgar"
            },
            {
                question: "What sacred toxic liquid does Paul drink to unlock his full prescient visions?",
                options: ["Spice Malange", "Gom Jabbar","Water of Life", "Desert Dew"],
                answer: "Water of Life"
            },
            {
                question: "What is the name of Baron Harkonnen's deadly nephew whome Paul challenges in a duel to claim Arrakis?",
                options: ["Feyd-Rautha", "Glossu Rabban", "Thufir Hawat", "Gurney Halleck"],
                answer: "Feyd-Rautha"
            },
            {
                question: "Who does Paul agree to marry to claim the throne from Emperor Shaddam IV?",
                options: ["Lady Jessica", "Chani", "Princess Irulan",  "Lady Margot"],
                answer: "Princess Irulan"
            },
            {
                question: "How does Paul force teh Emperor and the Great Houses to take his claim seriously?",
                options: ["Threatens to destroy the spice fields", "Destroys the Imperial palace on Kaitain", "Captures the Spacing Guild's flagship",
                "Bans all starships from Arrakis"],
                answer: "Threatens to destroy the spice fields"
            },
            {
                question: "What triggered the Holy War led by the Fremen at teh end of Dune: Part Two?",
                options: ["Harkonnens stealing the Water of Life", "Paul dying to hands of Reyd-Rautha",
                "Great Houses refusing Paul's rule", "Paul killing the Emperor and Karkonnens"],
                answer: "Great Houses refusing Paul's rule"
            }
            //more quiestions!
        ]
    }



    // clock work funstion
    function update_countdown() {
        const now = Date.now();
        const diff = target_date - now;

        if (diff <= 0) {
            if (days) days.textContent = "00";
            if (hours) hours.textContent = "00";
            if (minutes) minutes.textContent = "00";
            if (seconds) seconds.textContent = "00";
            clearInterval(timerInterval);
            return;
        }
        //vars for updating the clock hands or digi hands what ever its called
        const days_up = Math.floor(diff / (1000*60*60*24));
        const hours_up = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const minutes_up = Math.floor((diff / (1000 * 60)) % 60);
        const seconds_up = Math.floor((diff / 1000) % 60);

        if (days) days.textContent = String(days_up).padStart(2, "0");
        if (hours) hours.textContent = String(hours_up).padStart(2, "0");
        if (minutes) minutes.textContent = String(minutes_up).padStart(2, "0");
        if (seconds) seconds.textContent = String(seconds_up).padStart(2, "0");
    }

    update_countdown();
    let timerInterval;



    // testing testing 1..2..3.. audio work in progress
    const tick_audio = document.getElementById('tick-audio');
    const dune_audio = document.getElementById('dune-audio');
    const audio_button = document.getElementById('audio-button')

    let audio_muted = false;

    function start_all_audio() {
        if (audio_muted) return;

        if (tick_audio) {
            tick_audio.volume = 0.25;
            tick_audio.play().catch(() => {});
        }
        
        if (dune_audio) {
            dune_audio.volume=0.35;
            dune_audio.play().catch(() => {});
        }
    }

    start_all_audio();




    function audio_state() {
        [tick_audio, dune_audio].forEach(track => {
            if (!track) return;
            track.muted = audio_muted;
        });

        if (audio_button) {
            audio_button.textContent = audio_muted ? 'Sound: OFF' : 'Sound: ON'
        }

        if (!audio_muted) {
            start_all_audio();
        }
    }

    if (audio_button){
        audio_button.addEventListener('click', () => {
            audio_muted = !audio_muted;
            audio_state();
        })
    }



    //scroll pop ups 

    const recap_btn = document.getElementById('recap-btn')
    const recap_modal = document.getElementById('recap-modal')
    const close_recap = document.getElementById('close-recap')

    if (recap_btn && recap_modal) {
        recap_btn.addEventListener('click', () => {
            recap_modal.showModal();
        });
    }

    if (close_recap && recap_modal) {
        close_recap.addEventListener('click', () => {
            recap_modal.close();
        });
    }


    //since i was passing hte doomsday relaese date deadline heres a custom clock feature i am planning to add 
    const custom_date_input = document.getElementById('custom-date');
    const set_timer_btn = document.getElementById('set-timer-btn');
    const reset_timer_btn = document.getElementById('reset-timer-btn');
    const default_target_date = new Date("December 18, 2026 00:00:00");

    function start_countdown() {
        clearInterval(timerInterval);
        update_countdown();
        timerInterval = setInterval(update_countdown, 1000);
    }

    start_countdown();

    if (set_timer_btn && custom_date_input) {
        set_timer_btn.addEventListener('click', () => {
            if (!custom_date_input.value) return;
            target_date = new Date(custom_date_input.value);
            console.log("New target:", target_date)
            start_countdown();
        });
    }

    if (reset_timer_btn) {
        reset_timer_btn.addEventListener('click', () => {
            target_date = new Date(default_target_date);
            start_countdown();
        });
    }