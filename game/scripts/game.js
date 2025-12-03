import { Card } from "./card.js";
import { VectoriumCard } from "./vectoriumCard.js";
import { EventCard } from "./eventCard.js";
import { PlanetCard } from "./planetCard.js";
import { Ship } from "./ship.js";
import { Deck } from "./deck.js";
import { Marker } from "./marker.js";
import { calculateChebyshevDistance, calculateIndexNumberInRangeThatIsAGivenArgumentOfTypeInteger, checkIfEitherDiagonalOrOrthagonal } from "./commonFunctions.js";

var ambientSound = new Audio("./assets/Sounds/ambient.ogg");
var enemyKilledSound = new Audio("./assets/Sounds/tepyCh.ogg");
var errorSound = new Audio("./assets/Sounds/error.ogg");
var ejumpSound = new Audio("./assets/Sounds/liftoff.ogg");
var transferSound = new Audio("./assets/Sounds/transfer.ogg");
var deadSound = new Audio("./assets/Sounds/wasted.ogg");
var fightLostSound = new Audio("./assets/Sounds/aimge.ogg");
var clickSound = new Audio("./assets/Sounds/click.ogg");
var fightChosenSound = new Audio("./assets/Sounds/fight.ogg");
var ejumpChosenSound = new Audio("./assets/Sounds/calculating.ogg");
var drawSound = new Audio("./assets/Sounds/draw.ogg");
var policeSound = new Audio("./assets/Sounds/police.ogg");
var shipDoesntCareSound = new Audio("./assets/Sounds/degent.ogg");

function giveUp(message = "") // you lost, try again
{
    $("body").html(`<div class="dead">PRZEGRAŁEŚ</div><div class="sub_dead">${message}</div>`);
    deadSound.play();
}

function win(message = "ez") // you won, try again
{
    $("body").html(`<div class="win">WYGRAŁEŚ</div><div class="sub_win">${message}</div>`);
}

function outputError(turn = "") // you error, try again
{
    switch (turn)
    {
        case 1:
            $("#message").html(`Nie tędy droga<br>Wybierz planetę na start`);
            break

        case 2:
            $("#message").html(`Nie tędy droga<br>Kup towar<br>Skończyłeś->Zrobione`);
            break

        case 4:
            $("#message").html(`Nie tędy droga<br>Pora odlecieć`);
            break

        case 5:
            $("#message").html(`Nie tędy droga<br>Ciągnij kartę z wydarzeniem`);
            break

        case 6:
            $("#message").html(`Nie tędy droga<br>Sprzedaj towar<br>Skończyłeś->Zrobione`);
            break

        case 7:
            $("#message").html(`Nie tędy droga<br>Ulepsz swój statek<br>Skończyłeś->Zrobione`);
            break

        case "e_pet":
            $("#message").html(`Nie tędy droga<br>Wybierz planetę, na którą się ewakuujesz`);
            break

        case "pirates_attack_you":
            $("#message").html(`Nie tędy droga<br>Ciągnij kartę, atakują cię piraci`);
            break

        case "you_attack_pirates":
            $("#message").html(`Nie tędy droga<br>Ciągnij kartę, atakujesz piratów`);
            break

        case "invaders_attack_you":
            $("#message").html(`Nie tędy droga<br>Ciągnij kartę, atakują cię bandyci`);
            break

        case "you_attack_invaders":
            $("#message").html(`Nie tędy droga<br>Ciągnij kartę, atakujesz bandytów`);
            break

        case "you_get_fined":
            $("#message").html(`Nie tędy droga<br>Ciągnij kartę, pały cię złapały! Wypłata może cię ominąć, ale kara nie`);
            break

        case "e_jumping":
            $("#message").html(`Nie tędy droga<br>Ciągnij kartę, uciekasz, lecz nie wiesz gdzie skończysz`);
            break

        case "attack_or_ejump_pirates":
            $("#message").html(`Nie tędy droga<br>Zdecyduj się, atakować czy uciekać od piratów`);
            break

        case "attack_or_ejump_invaders":
            $("#message").html(`Nie tędy droga<br>Zdecyduj się, atakować czy uciekać od bandytów`);
            break

        default:
            $("#message").html(`Nie tędy droga<br>${turn}`);
            break;
    }

    errorSound.play()
}

$(document).ready(function(){
    ambientSound.loop = true;
    ambientSound.volume = 0.3;
    ambientSound.play();

    var month = 0; // the current month
    var turn = 1; // the current turn sequence, doesnt have to be int
    var selectedGoodIndex = 0; // i dont remember, but important
    var attackedBy; // card who attacks you
    var previousPlanet; // should be an attribute of marker but too late already to implement that fast

    var vectoriumCard = new VectoriumCard("./assets/VectoriumCard/Vectorium.jpg", 5); // vectorium card object
    var aidCard = new Card("./assets/VisualCards/PlayerAid.jpg"); // aid card object - just visual help
    var blankEventCard = new Card("./assets/VisualCards/Back_Events.jpg"); // visual back of the event card, used for clicking it

    var ship = new Ship([new Card("./assets/ShipCards/Ship3.jpg"), new Card("./assets/ShipCards/Ship2.jpg"), new Card("./assets/ShipCards/Ship1.jpg")], 2, 2, 3, 3, 0, 0, 0, 0) // ship object, half of the arguements is pointless/wrong - there shoud be markers but hell no right now

    var eventDeck = new Deck([  new EventCard("./assets/EventCards/event001.jpg", "none", 0, 1, 2, 1, 2, 3, 4, 0, 1, 2, 2, 2, true),
                                new EventCard("./assets/EventCards/event002.jpg", "none", 0, 3, 2, 2, 3, 1, 2, 1, 3, 1, 3, 1, true),
                                new EventCard("./assets/EventCards/event003.jpg", "none", 0, 2, 3, 2, 1, 1, 2, 3, 1, 2, 3, 1, true),
                                new EventCard("./assets/EventCards/event004.jpg", "none", 0, 1, 2, 0, 3, 2, 2, 0, 1, 2, 2, 2, true),
                                new EventCard("./assets/EventCards/event005.jpg", "none", 0, 2, 1, 2, 3, 1, 2, 0, 2, 1, 1, 1, true),
                                new EventCard("./assets/EventCards/event006.jpg", "none", 0, 1, 2, 2, 2, 3, 1, 2, 4, 1, 2, 1, true),
                                new EventCard("./assets/EventCards/event007.jpg", "none", 0, 2, 0, 0, 2, 1, 2, 1, 4, 1, 1, 3, true),
                                new EventCard("./assets/EventCards/event008.jpg", "invader", 2, 1, 2, 1, 2, 1, 2, 3, 4, 2, 1, 2, true),
                                new EventCard("./assets/EventCards/event009.jpg", "pirate", 3, 0, 1, 2, 3, 1, 2, 2, 3, 3, 3, 2, false),
                                new EventCard("./assets/EventCards/event010.jpg", "pirate", 2, 1, 2, 2, 2, 2, 3, 1, 3, 1, 2, 1, false),
                                new EventCard("./assets/EventCards/event011.jpg", "pirate", 1, 1, 1, 2, 2, 1, 2, 0, 2, 3, 1, 3, false),
                                new EventCard("./assets/EventCards/event012.jpg", "pirate", 2, 1, 2, 1, 2, 2, 3, 2, 1, 1, 2, 3, false),
                                new EventCard("./assets/EventCards/event013.jpg", "pirate", 1, 1, 1, 1, 2, 1, 2, 2, 3, 2, 3, 2, false),
                                new EventCard("./assets/EventCards/event014.jpg", "pirate", 1, 0, 2, 1, 0, 2, 1, 0, 0, 2, 1, 1, false),
                                new EventCard("./assets/EventCards/event015.jpg", "police", 0, 0, 1, 3, 4, 2, 2, 1, 2, 1, 1, 2, false),
                                new EventCard("./assets/EventCards/event016.jpg", "police", 0, 1, 2, 2, 1, 3, 1, 4, 4, 3, 2, 2, false),
    ], -1); // deck of event cards, all important

    var planetDeck = new Deck([ new PlanetCard("./assets/PlanetCards/planet001.jpg", 1, 0, -1, 0, 3, 0),
                                new PlanetCard("./assets/PlanetCards/planet002.jpg", 1, -1, 0, 0, 1, 0),
                                new PlanetCard("./assets/PlanetCards/planet003.jpg", 0, 1, 0, 2, 2, 0),
                                new PlanetCard("./assets/PlanetCards/planet004.jpg", 0, -1, 1, -1, 1, 0),
                                new PlanetCard("./assets/PlanetCards/planet005.jpg", -1, 0, 0, 0, 2, 0),
                                new PlanetCard("./assets/PlanetCards/planet006.jpg", 1, 1, 0, 1, 1, 0),
                                new PlanetCard("./assets/PlanetCards/planet007.jpg", 0, -1, 0, 1, 1, 0),
                                new PlanetCard("./assets/PlanetCards/planet008.jpg", 0, -1, -1, -1, 1, 0),
                                new PlanetCard("./assets/PlanetCards/planet009.jpg", -1, 1, 1, 0, 2, 0),
                                new PlanetCard("./assets/PlanetCards/planet010.jpg", 1, 1, -1, -1, 1, 0),
                                new PlanetCard("./assets/PlanetCards/planet011.jpg", 1, 0, 1, 1, 3, 0),
                                new PlanetCard("./assets/PlanetCards/planet012.jpg", 0, -1, 1, 0, 2, 0),
                                new PlanetCard("./assets/PlanetCards/planet013.jpg", 0, 0, 1, 0, 0, 0),
                                new PlanetCard("./assets/PlanetCards/planet014.jpg", 0, 1, 1, 2, 1, 0),
                                new PlanetCard("./assets/PlanetCards/planet015.jpg", 0, 1, 0, 2, 1, 0),
                                new PlanetCard("./assets/PlanetCards/planet016.jpg", 1, 1, 1, 1, 1, 0),
                                new PlanetCard("./assets/VisualCards/Back_Planets.jpg", 1, 0, -1, 0, 3, 1),
                                new PlanetCard("./assets/VisualCards/Back_Planets.jpg", 1, -1, 0, 0, 1, 1),
                                new PlanetCard("./assets/VisualCards/Back_Planets.jpg", 0, 1, 0, 2, 2, 1),
                                new PlanetCard("./assets/VisualCards/Back_Planets.jpg", 0, -1, 1, -1, 1, 1),
                                new PlanetCard("./assets/VisualCards/Back_Planets.jpg", -1, 0, 0, 0, 2, 1),
                                new PlanetCard("./assets/VisualCards/Back_Planets.jpg", 1, 1, 0, 1, 1, 1),
                                new PlanetCard("./assets/VisualCards/Back_Planets.jpg", 0, -1, 0, 1, 1, 1),
                                new PlanetCard("./assets/VisualCards/Back_Planets.jpg", 0, -1, -1, -1, 1, 1),
                                new PlanetCard("./assets/VisualCards/Back_Planets.jpg", -1, 1, 1, 0, 2, 1),
                                new PlanetCard("./assets/VisualCards/Back_Planets.jpg", 1, 1, -1, -1, 1, 1),
                                new PlanetCard("./assets/VisualCards/Back_Planets.jpg", 1, 0, 1, 1, 3, 1),
                                new PlanetCard("./assets/VisualCards/Back_Planets.jpg", 0, -1, 1, 0, 2, 1),
                                new PlanetCard("./assets/VisualCards/Back_Planets.jpg", 0, 0, 1, 0, 0, 1),
                                new PlanetCard("./assets/VisualCards/Back_Planets.jpg", 0, 1, 1, 2, 1, 1),
                                new PlanetCard("./assets/VisualCards/Back_Planets.jpg", 0, 1, 0, 2, 1, 1),
                                new PlanetCard("./assets/VisualCards/Back_Planets.jpg", 1, 1, 1, 1, 1, 1)
    ], -1); // deck of planet cards, almost all important

    var vectoriumMarker = new Marker("./assets/Tokens/Marker_Token.png", "vectorium", vectoriumCard.vectorium, "vectorium_amount", "vectorium_amount_marker"); // current amount of vectorium fuel/currency
    var engineMarker = new Marker("./assets/Tokens/Marker_Token.png", "SILNIKI", ship.engines, "engine_level", "engine_level_marker"); // current engine level
    var defenceMarker = new Marker("./assets/Tokens/Marker_Token.png", "OBRONA", ship.defences, "defence_amount", "defence_amount_marker"); // current ship defences number
    var cargoMarker = new Marker("./assets/Tokens/Marker_Token.png", "ŁADOWNIA", ship.cargoSpace, "cargo_space", "cargo_space_marker"); // current ship storage capacity
    var rocketMarker = new Marker("./assets/Tokens/Marker_Token.png", "RAKIETY", ship.rockets, "rocket_amount", "rocket_amount_marker"); // current number of ship weapons
    var planetMarker = new Marker("./assets/Tokens/Ship_Token.png", "planet", -1, "planet_on", "planet_on_marker");

    var illegalsMarker = new Marker("./assets/Tokens/Cargo_Token.png", "MEFEDRON", ship.illegals, "cargo_illegals", "cargo_illegals_marker"); // amount of illegals in cargo
    var industrialsMarker = new Marker("./assets/Tokens/Cargo_Token.png", "CHEMIA", ship.industrials, "cargo_industrials", "cargo_industrials_marker"); // amount of industrials in cargo
    var weaponsMarker = new Marker("./assets/Tokens/Cargo_Token.png", "BRONIE", ship.weapons, "cargo_weapons", "cargo_weapons_marker"); // amount of weapons in cargo
    var agriculturalsMarker = new Marker("./assets/Tokens/Cargo_Token.png", "ROLNICZE", ship.agriculturals, "cargo_agriculturals", "cargo_agriculturals_marker"); // amount of agriculturals in cargo

    const selectable = [agriculturalsMarker, weaponsMarker, industrialsMarker, illegalsMarker, engineMarker, defenceMarker, cargoMarker, rocketMarker]; // all markers which's values can be changed by the player by buing their functionality

    function refresh() // refreshes all markers
    {
        vectoriumMarker.update(-1, true);
        engineMarker.update(1, false);
        defenceMarker.update(1, false);
        cargoMarker.update(1, false);
        rocketMarker.update(1, false);
        planetMarker.update(1, false);

        illegalsMarker.update(1, true);
        industrialsMarker.update(1, true);
        weaponsMarker.update(1, true);
        agriculturalsMarker.update(1, true);
    }

    function drawEventCard() // draws an event card the way it should be drawn, wait it also makes planetMarker, so the name is good then
    {
        if (eventDeck.currentIndex < eventDeck.cards.length - 1)
        {
            eventDeck.next();
            console.log(`ciągniesz kartę ${eventDeck.getCurrentIndex()}`);
            $("#event").html(`<img src="${eventDeck.getCurrent().getImage()}" class="card_size_large_vertical" />`);
        }
        else
        {
            month++;
            switch (month)
            {
                case 1:
                    vectoriumMarker.value -= 5;
                    break;

                case 2:
                    vectoriumMarker.value -= 10;
                    break;

                case 3:
                    vectoriumMarker.value -= 10;
                    break;

                case 4:
                    vectoriumMarker.value -= 15;
                    break;

                default:
                    vectoriumMarker.value -= 69;
                    break;
            }
            vectoriumMarker.update(-1, true);
            $("#message").text(`Kolejny miesiąc! Pobrano należne opłaty za kredyt`);
            if (vectoriumMarker.value < 0)
            {
                giveUp("Nie stać cię na ratę");
                return 0;
            }
            console.log(`kolejny miesiąc! już ${month} za tobą!`);
            if (month > 3)
            {
                win();
                return 0;
            }
            eventDeck.setCurrentIndex(-1);
            eventDeck.shuffle(50);

            eventDeck.next();
            eventDeck.next();
            eventDeck.next();
            console.log(`ciągniesz kartę ${eventDeck.getCurrentIndex()}`);
            $("#event").html(`<img src=\"${eventDeck.getCurrent().getImage()}\" class="card_size_large_vertical" />`);
        }
    }
    
    function damageShip() // decreases one track by one and returns what did it damage
    {
        var tracks = [engineMarker, defenceMarker, cargoMarker, rocketMarker];

        var track1;
        var track2;
        var temp;

        for (var i = 0; i < 10; i++)
        {
            track1 = Math.floor(Math.random() * tracks.length);
            track2 = Math.floor(Math.random() * tracks.length);

            temp = tracks[track1];
            tracks[track1] = tracks[track2];
            tracks[track2] = temp;
        }

        while (tracks.length > 0)
        {
            // console.log("utknąłem w pętli send help"); // for debugging
            if (tracks[0].value > 1)
            {
                tracks[0].value--;
                tracks[0].update(1, false);
                if (cargoMarker.value < agriculturalsMarker.value + weaponsMarker.value + industrialsMarker.value + illegalsMarker.value)
                {
                    var cargos = [illegalsMarker, industrialsMarker, weaponsMarker, agriculturalsMarker];

                    var cargo1;
                    var cargo2;
                    var temp;

                    for (var i = 0; i < 10; i++)
                    {
                        cargo1 = Math.floor(Math.random() * tracks.length);
                        cargo2 = Math.floor(Math.random() * tracks.length);

                        temp = cargos[cargo1];
                        cargos[cargo1] = cargos[cargo2];
                        cargos[cargo2] = temp;
                    }

                    while (cargos.length > 0)
                    {
                        if (cargos[0].value > 0)
                        {
                            cargos[0].value--;
                            cargos[0].update(1, true);
                            break;
                        }
                        cargos.shift();
                    }
                }
                break;
            }
            tracks.shift();
        }

        if (tracks.length == 0)
        {
            giveUp("Zniszczyli ci statek");
        }
        else
        {
            return tracks[0];
        }
    }

    function generateUniverse() // draws the universe would be actually better to say because it well... draws the universe cards in the grid - pretty self-explainatory
    {
        $("#planets").html(`<div id="planet_on"></div>`);
        for (var i = 0; i < 5; i++)
        {
            $("#planets").append(`<div id="planets_row_${i}" class="planets_row"></div>`);
            for (var j = 0; j < 6; j++)
            {
                planetDeck.next();
                planetDeck.getCurrent().setCoords(i, j);
                planetDeck.getCurrent().setImgTagId(`planet_${i}_${j}`);
                $(`#planets_row_${i}`).append(`<img src="${planetDeck.getCurrent().getImage()}" id="planet_${i}_${j}" class="planet_card" />`);
                console.log("wygenerowano planete");
            }
        }
    }

    eventDeck.shuffle(50); // shuffling the deck

    planetDeck.shuffle(100); // also shuffling, but longer

    $("#vectorium").html(`<img src=\"${vectoriumCard.getImage()}\" class="card_size_large_horizontal" />`); // inserting vectorium card into html
    
    $("#aid").html(`<img src=\"${aidCard.getImage()}\" class="card_size_large_vertical" />`); // same but with aid card
    
    $("#event_blank").html(`<img src=\"${blankEventCard.getImage()}\" id="event_blank_card" class="card_size_large_vertical" />`); // guess what

    $("#ship_rear").html(`<img src=\"${ship.shipParts[0].getImage()}\" class="card_size_medium_horizontal" />`); // inserting rear part of the ship
    $("#ship_middle").html(`<img src=\"${ship.shipParts[1].getImage()}\" class="card_size_medium_horizontal" />`); // inserting mid card
    $("#ship_front").html(`<img src=\"${ship.shipParts[2].getImage()}\" class="card_size_medium_horizontal" />`); // inserting ship front card

    generateUniverse(); // generates the universe for the first time
    console.log("wygenerowaliśmy wszechświat"); // just an informational message

    vectoriumMarker.generateGrid(6, 4); // generation of visualisation of vectorium marker
    engineMarker.generateLine(); // and of engine marker
    defenceMarker.generateLine(); // ...
    cargoMarker.generateLine(); // ...
    rocketMarker.generateLine(); // ...
    planetMarker.generateGrid(6, 5); // ...

    illegalsMarker.generateGrid(2, 3); // help
    industrialsMarker.generateGrid(2, 3); // ...
    weaponsMarker.generateGrid(2, 3); // ...
    agriculturalsMarker.generateGrid(2, 3); // ... 

    refresh(); // refreshes all the markers at once so that they show the actual value 

    eventDeck.next(); // skips one card
    eventDeck.next(); // and another one
    eventDeck.next(); // and yet another
    console.log(`ciągniesz kartę ${eventDeck.getCurrentIndex()}`); // just an info
    $("#event").html(`<img src="${eventDeck.getCurrent().getImage()}" class="card_size_large_vertical" />`); // inserting the proper event card there

    $("#select_go_left").click(function(){ 
        clickSound.play();
        selectedGoodIndex = calculateIndexNumberInRangeThatIsAGivenArgumentOfTypeInteger(selectedGoodIndex + 7, 8);
        console.log(selectedGoodIndex);
        $("#selected").text(selectable[selectedGoodIndex].name);
    });

    $("#select_go_right").click(function(){ 
        clickSound.play();
        selectedGoodIndex = calculateIndexNumberInRangeThatIsAGivenArgumentOfTypeInteger(selectedGoodIndex + 1, 8);
        console.log(selectedGoodIndex);
        $("#selected").text(selectable[selectedGoodIndex].name);
    });

    $("#buy").click(function(){ 
        if (turn == 2)
        {
            clickSound.play();
            switch (selectable[selectedGoodIndex].name)
            {
                case agriculturalsMarker.name:
                    if (vectoriumMarker.value >= Math.max(eventDeck.getCurrent().agriculturalsBuy + planetDeck.cards[planetMarker.value].agriculturalsModifier, 1) && eventDeck.getCurrent().agriculturalsBuy > 0 && agriculturalsMarker.value + weaponsMarker.value + industrialsMarker.value + illegalsMarker.value < cargoMarker.value)
                    {
                        vectoriumMarker.value -= Math.max(eventDeck.getCurrent().agriculturalsBuy + planetDeck.cards[planetMarker.value].agriculturalsModifier, 1);
                        agriculturalsMarker.value++;
                        vectoriumMarker.update(-1, true);
                        agriculturalsMarker.update(1, true);
                    }
                    else if (eventDeck.getCurrent().agriculturalsBuy == 0)
                    {
                        $("#message").text(`Tego tu nie sprzedają`);
                    }
                    else if (agriculturalsMarker.value + weaponsMarker.value + industrialsMarker.value + illegalsMarker.value < cargoMarker.value)
                    {
                        $("#message").text(`Nie stać cię na ten dobrobyt`);
                    }
                    else
                    {
                        $("#message").text(`Nie masz już miejsca`);
                    }
                    break;

                case weaponsMarker.name:
                    if (vectoriumMarker.value >= Math.max(eventDeck.getCurrent().weaponsBuy + planetDeck.cards[planetMarker.value].weaponsModifier, 1) && eventDeck.getCurrent().weaponsBuy > 0 && agriculturalsMarker.value + weaponsMarker.value + industrialsMarker.value + illegalsMarker.value < cargoMarker.value)
                    {
                        vectoriumMarker.value -= Math.max(eventDeck.getCurrent().weaponsBuy + planetDeck.cards[planetMarker.value].weaponsModifier, 1);
                        weaponsMarker.value++;
                        vectoriumMarker.update(-1, true);
                        weaponsMarker.update(1, true);
                    }
                    else if (eventDeck.getCurrent().weaponsBuy == 0)
                    {
                        $("#message").text(`Tego tu nie sprzedają`);
                    }
                    else if (agriculturalsMarker.value + weaponsMarker.value + industrialsMarker.value + illegalsMarker.value < cargoMarker.value)
                    {
                        $("#message").text(`Nie stać cię na ten dobrobyt`);
                    }
                    else
                    {
                        $("#message").text(`Nie masz już miejsca`);
                    }
                    break;

                case industrialsMarker.name:
                    if (vectoriumMarker.value >= Math.max(eventDeck.getCurrent().industrialsBuy + planetDeck.cards[planetMarker.value].industrialsModifier, 1) && eventDeck.getCurrent().industrialsBuy > 0 && agriculturalsMarker.value + weaponsMarker.value + industrialsMarker.value + illegalsMarker.value < cargoMarker.value)
                    {
                        vectoriumMarker.value -= Math.max(eventDeck.getCurrent().industrialsBuy + planetDeck.cards[planetMarker.value].industrialsModifier, 1);
                        industrialsMarker.value++;
                        vectoriumMarker.update(-1, true);
                        industrialsMarker.update(1, true);
                    }
                    else if (eventDeck.getCurrent().industrialsBuy == 0)
                    {
                        $("#message").text(`Tego tu nie sprzedają`);
                    }
                    else if (agriculturalsMarker.value + weaponsMarker.value + industrialsMarker.value + illegalsMarker.value < cargoMarker.value)
                    {
                        $("#message").text(`Nie stać cię na ten dobrobyt`);
                    }
                    else
                    {
                        $("#message").text(`Nie masz już miejsca`);
                    }
                    break;

                case illegalsMarker.name:
                    if (vectoriumMarker.value >= Math.max(eventDeck.getCurrent().illegalsBuy + planetDeck.cards[planetMarker.value].illegalsModifier, 1) && eventDeck.getCurrent().illegalsBuy > 0 && agriculturalsMarker.value + weaponsMarker.value + industrialsMarker.value + illegalsMarker.value < cargoMarker.value)
                    {
                        vectoriumMarker.value -= Math.max(eventDeck.getCurrent().illegalsBuy + planetDeck.cards[planetMarker.value].illegalsModifier, 1);
                        illegalsMarker.value++;
                        vectoriumMarker.update(-1, true);
                        illegalsMarker.update(1, true);
                    }
                    else if (eventDeck.getCurrent().illegalsBuy == 0)
                    {
                        $("#message").text(`Tego tu nie sprzedają`);
                    }
                    else if (agriculturalsMarker.value + weaponsMarker.value + industrialsMarker.value + illegalsMarker.value < cargoMarker.value)
                    {
                        $("#message").text(`Nie stać cię na ten dobrobyt`);
                    }
                    else
                    {
                        $("#message").text(`Nie masz już miejsca`);
                    }
                    break;

                default:
                    $("#message").text(`Ten dobrobyt nie nadaje się na handel`);
            }
        }
        else if (turn == 7)
        {
            clickSound.play();
            switch (selectable[selectedGoodIndex].name)
            {
                case engineMarker.name:
                    if (vectoriumMarker.value >= 3 && engineMarker.value < 5)
                    {
                        vectoriumMarker.value -= 3;
                        engineMarker.value++;
                        vectoriumMarker.update(-1, true);
                        engineMarker.update(1, false);
                    }
                    else if (engineMarker.value == 5)
                    {
                        $("#message").text(`Już to wymaksowałeś`);
                    }
                    else
                    {
                        $("#message").text(`Nie stać cię na ten dobrobyt`);
                    }
                    break;

                case defenceMarker.name:
                    if (vectoriumMarker.value >= 5 && defenceMarker.value < 5)
                    {
                        vectoriumMarker.value -= 5;
                        defenceMarker.value++;
                        vectoriumMarker.update(-1, true);
                        defenceMarker.update(1, false);
                    }
                    else if (defenceMarker.value == 5)
                    {
                        $("#message").text(`Już to wymaksowałeś`);
                    }
                    else
                    {
                        $("#message").text(`Nie stać cię na ten dobrobyt`);
                    }
                    break;

                case cargoMarker.name:
                    if (vectoriumMarker.value >= 5 && cargoMarker.value < 5)
                    {
                        vectoriumMarker.value -= 5;
                        cargoMarker.value++;
                        vectoriumMarker.update(-1, true);
                        cargoMarker.update(1, false);
                    }
                    else if (engineMarker.value == 5)
                    {
                        $("#message").text(`Już to wymaksowałeś`);
                    }
                    else
                    {
                        $("#message").text(`Nie stać cię na ten dobrobyt`);
                    }
                    break;

                case rocketMarker.name:
                    if (vectoriumMarker.value >= 4 && rocketMarker.value < 5)
                    {
                        vectoriumMarker.value -= 4;
                        rocketMarker.value++;
                        vectoriumMarker.update(-1, true);
                        rocketMarker.update(1, false);
                    }
                    else if (engineMarker.value == 5)
                    {
                        $("#message").text(`Już to wymaksowałeś`);
                    }
                    else
                    {
                        $("#message").text(`Nie stać cię na ten dobrobyt`);
                    }
                    break;

                default:
                    $("#message").text(`Teraz jesteś w sklepie ze statkami`);
            }
        }
        else
        {
            outputError(turn);
        }
    });

    $("#sell").click(function(){
        if (turn == 6)
        {
            clickSound.play();
            switch (selectable[selectedGoodIndex].name)
            {
                case agriculturalsMarker.name:
                    if (eventDeck.getCurrent().agriculturalSell > 0 && agriculturalsMarker.value > 0)
                    {
                        vectoriumMarker.value = Math.min(vectoriumMarker.value + eventDeck.getCurrent().agriculturalSell + planetDeck.cards[planetMarker.value].agriculturalsModifier, 20);
                        agriculturalsMarker.value--;
                        console.log(`vectorium: ${vectoriumMarker.value}`);
                        vectoriumMarker.update(-1, true);
                        agriculturalsMarker.update(1, true);
                    }
                    else if (agriculturalsMarker.value == 0)
                    {
                        $("#message").text(`Nie masz już zapasu`);
                    }
                    else
                    {
                        $("#message").text(`Tego tu nie kupują`);
                    }
                    break;
                
                case weaponsMarker.name:
                    if (eventDeck.getCurrent().weaponsSell > 0 && weaponsMarker.value > 0)
                    {
                        vectoriumMarker.value = Math.min(vectoriumMarker.value + eventDeck.getCurrent().weaponsSell + planetDeck.cards[planetMarker.value].weaponsModifier, 20);
                        weaponsMarker.value--;
                        vectoriumMarker.update(-1, true);
                        weaponsMarker.update(1, true);
                    }
                    else if (weaponsMarker.value == 0)
                    {
                        $("#message").text(`Nie masz już zapasu`);
                    }
                    else
                    {
                        $("#message").text(`Tego tu nie kupują`);
                    }
                    break;

                case industrialsMarker.name:
                    if (eventDeck.getCurrent().industrialsSell > 0 && industrialsMarker.value > 0)
                    {
                        vectoriumMarker.value = Math.min(vectoriumMarker.value + eventDeck.getCurrent().industrialsSell + planetDeck.cards[planetMarker.value].industrialsModifier, 20);
                        industrialsMarker.value--;
                        vectoriumMarker.update(-1, true);
                        industrialsMarker.update(1, true);
                    }
                    else if (industrialsMarker.value == 0)
                    {
                        $("#message").text(`Nie masz już zapasu`);
                    }
                    else
                    {
                        $("#message").text(`Tego tu nie kupują`);
                    }
                    break;

                case illegalsMarker.name:
                    if (eventDeck.getCurrent().illegalsSell > 0 && illegalsMarker.value > 0)
                    {
                        vectoriumMarker.value = Math.min(vectoriumMarker.value + eventDeck.getCurrent().illegalsSell + planetDeck.cards[planetMarker.value].illegalsModifier, 20);
                        illegalsMarker.value--;
                        vectoriumMarker.update(-1, true);
                        illegalsMarker.update(1, true);
                    }
                    else if (illegalsMarker.value == 0)
                    {
                        $("#message").text(`Nie masz już zapasu`);
                    }
                    else
                    {
                        $("#message").text(`Tego tu nie kupują`);
                    }
                    break;

                default:
                    $("#message").text(`Tego dobrobytu nie możesz sprzedać`);
            }
        }
        else
        {
            outputError(turn);
        }
    });

    $("#next_turn").click(function(){ 
        switch (turn)
        {
            case 2:
                clickSound.play();
                turn = 4;
                $("#message").text(`Poleć na inną planetę`);
                break;

            case 6:
                clickSound.play();
                turn = 7;
                $("#message").text(`Ulepsz swój statek`);
                break;

            case 7:
                clickSound.play();
                turn = 2;
                $("#message").text(`Kup towar`);
                break;

            default:
                outputError(turn);
                break;
        }
    });

    $(document).on('click', '.planet_card', function(){ // this has to be like that because the normal way ( $(.".planet_card").click ) it wont work after misjump because regenerating i dont even know how to name it it just sucks a bit i think like who came up with such an idea that it works one time and the other it doesnt
        console.log("planet click confirmed");
        if (turn == 1)
        {
            console.log(this.id);
            // $("#" + this.id).attr("src", "./assets/VisualCards/Back_Planets.jpg"); // for debugging the game likes bugs there is even one in the ship and one on the token and even more on the cards
            for (var i = 0; i < 32; i++)
            {
                if (planetDeck.cards[i].imgTagId == this.id)
                {
                    if (planetDeck.cards[i].isVoid)
                    {
                        $("#message").text("Wybierz planetę!");
                    }
                    else
                    {
                        transferSound.play();
                        console.log(`to planeta ${i}`);
                        planetMarker.value = i;
                        planetMarker.update(0, false);
                        turn = 2;
                        $("#message").text("Kup towar");
                        previousPlanet = planetDeck.cards[planetMarker.value];
                    }
                    break;
                }
            }
        }
        else if (turn == 4 || turn == 41)
        {
            console.log(this.id);
            // $("#" + this.id).attr("src", "./assets/VisualCards/Back_Planets.jpg"); // for debugging the game likes bugs there is even one in the ship and one on the token and even more on the cards
            for (var i = 0; i < 32; i++)
            {
                if (planetDeck.cards[i].imgTagId == this.id && planetDeck.cards[planetMarker.value].imgTagId != this.id)
                {
                    if (planetDeck.cards[i].isVoid)
                    {
                        $("#message").text("Wybierz planetę!");
                    }
                    else if (!checkIfEitherDiagonalOrOrthagonal(planetDeck.cards[planetMarker.value].x, planetDeck.cards[planetMarker.value].y, planetDeck.cards[i].x, planetDeck.cards[i].y))
                    {
                        $("#message").text("Nie potrafisz wykonać tak skomplikowanego manewru");
                    }
                    else if (calculateChebyshevDistance(planetDeck.cards[planetMarker.value].x, planetDeck.cards[planetMarker.value].y, planetDeck.cards[i].x, planetDeck.cards[i].y) > engineMarker.value)
                    {
                        $("#message").text("Za mało mocy na taką odległość");
                    }
                    else if (this.id == previousPlanet.imgTagId && turn != 41)
                    {
                        $("#message").text("Nie możesz się wracać na tę samą planetę bez powodu");
                    }
                    else
                    {
                        previousPlanet = planetDeck.cards[planetMarker.value];
                        if (vectoriumMarker.value < 1)
                        {
                            giveUp("Nie stać cię na tą podróż");
                            return 0;
                        }
                        transferSound.play();
                        console.log(`to planeta ${i}`);
                        planetMarker.value = i;
                        planetMarker.update(0, false);
                        turn = 5;
                        $("#message").text(`Ciągnij kartę z wydarzeniem`);
                        vectoriumMarker.value--;
                        vectoriumMarker.update(-1, true);
                    }
                    break;
                }
            }
        }
        else if (turn == "e_pet")
        {
            console.log(this.id);
            // $("#" + this.id).attr("src", "./assets/VisualCards/Back_Planets.jpg"); // for debugging the game likes bugs there is even one in the ship and one on the token and even more on the cards
            for (var i = 0; i < 32; i++)
            {
                if (planetDeck.cards[i].imgTagId == this.id && planetDeck.cards[planetMarker.value].imgTagId != this.id)
                {
                    if (planetDeck.cards[i].isVoid)
                    {
                        $("#message").text("Wybierz planetę!");
                    }
                    else if (!checkIfEitherDiagonalOrOrthagonal(planetDeck.cards[planetMarker.value].x, planetDeck.cards[planetMarker.value].y, planetDeck.cards[i].x, planetDeck.cards[i].y))
                    {
                        $("#message").text("Nie potrafisz wykonać tak skomplikowanego manewru");
                    }
                    else if (calculateChebyshevDistance(planetDeck.cards[planetMarker.value].x, planetDeck.cards[planetMarker.value].y, planetDeck.cards[i].x, planetDeck.cards[i].y) > engineMarker.value)
                    {
                        $("#message").text("Za mało mocy na taką odległość");
                    }
                    else
                    {
                        if (vectoriumMarker.value < 1)
                        {
                            giveUp("Nie stać cię na tą podróż");
                            return 0;
                        }
                        ejumpSound.play();
                        console.log(`to planeta ${i}`);
                        planetMarker.value = i;
                        planetMarker.update(0, false);
                        turn = 5;
                        $("#message").text(`Ciągnij kartę z wydarzeniem`);
                        vectoriumMarker.value--;
                        vectoriumMarker.update(-1, true);

                        var savedPlanet = planetDeck.cards[planetMarker.value];
                        var temp;

                        planetDeck.shuffle(100, -1);

                        for (var i = 0; i < 32; i++)
                        {
                            if (planetDeck.cards[i] == savedPlanet)
                            {
                                temp = planetDeck.cards[planetMarker.value];
                                planetDeck.cards[planetMarker.value] = planetDeck.cards[i];
                                planetDeck.cards[i] = temp;

                                break;
                            }
                        }

                        generateUniverse();
                        planetMarker.generateGrid(6, 5);
                        planetMarker.update(0, false);
                    }
                    break;
                }
            }

            // var savedPlanet = planetDeck.cards[planetMarker.value];
            // var temp;

            // planetDeck.shuffle(100, -1);

            // for (var i = 0; i < 32; i++)
            // {
            //     if (planetDeck.cards[i] == savedPlanet)
            //     {
            //         temp = planetDeck.cards[planetMarker.value];
            //         planetDeck.cards[planetMarker.value] = planetDeck.cards[i];
            //         planetDeck.cards[i] = temp;

            //         break;
            //     }
            // }

            // generateUniverse();
            // planetMarker.generateGrid(6, 5);
            // planetMarker.update(0, false);
            
        }
        else
        {
            outputError(turn);
        }
    });

    $("#event_blank_card").click(function(){
        if (turn == 5)
        {
            drawSound.play();
            drawEventCard();

            if (eventDeck.getCurrent().eventType == "pirate")
            {
                turn = "pirates_attack_you";
                attackedBy = eventDeck.getCurrent();
                $("#message").html(`Najeżdżają cię piraci!<br>Ciągnij kartę`);
            }
            else if (eventDeck.getCurrent().eventType == "invader")
            {
                turn = "attack_or_ejump_invaders";
                attackedBy = eventDeck.getCurrent();
                $("#message").html(`Bandyci na drodze, zrób coś!`);
            }
            else if (eventDeck.getCurrent().eventType == "police" && illegalsMarker.value > 0)
            {
                turn = "you_get_fined";
                $("#message").html(`Nachodzą cię pały!<br>Ciągnij kartę, płacisz mandat!`);
            }
            else if (eventDeck.getCurrent().eventType == "police" && illegalsMarker.value == 0)
            {
                turn = 6;
                $("#message").html(`Nachodzą cię pały!<br>Na szczęście nic nie znaleźli<br>Sprzedaj towar`);
            }
            else{
                turn = 6;
                $("#message").text(`Sprzedaj towar`);
            }
        }
        else if (turn == "pirates_attack_you")
        {
            drawEventCard();

            console.log(attackedBy.eventNumber); // problems are occuring this is very not good
            if (eventDeck.getCurrent().aggression + month + attackedBy.eventNumber > eventDeck.getCurrent().defensive + defenceMarker.value) // this happens if the pirates are better than you
            {
                fightLostSound.play();
                $("#message").html(`Przegrałeś z piratami<br>Walcz dalej albo uciekaj`);
                turn = "attack_or_ejump_pirates";
                damageShip();
            }
            else
            {
                shipDoesntCareSound.play();
                $("#message").html(`Piraci odbili się od statku, ale nadal cię otaczją<br>Zrób coś`);
            }

            turn = "attack_or_ejump_pirates"; // differs from attacking invaders in that you get vectorium after killing pirates and you dont after killing invaders and the police you cant kill if you were curious but i think thats pretty obvious that this is not grand theft auto
        }
        else if (turn == "you_attack_pirates")
        {
            drawEventCard();

            if (eventDeck.getCurrent().aggression + rocketMarker.value > eventDeck.getCurrent().defensive + attackedBy.eventNumber + month)
            {
                enemyKilledSound.play();
                $("#message").html(`Wygrałeś z piratami<br>Sprzedaj towar`);
                if (attackedBy.eventNumber == 1)
                {
                    vectoriumMarker.value += 1;
                }
                else if (attackedBy.eventNumber == 2)
                {
                    vectoriumMarker.value += 3;
                }
                else if (attackedBy.eventNumber == 3)
                {
                    vectoriumMarker.value += 4;
                }
                vectoriumMarker.update(-1, true);
                turn = 6;
            }
            else
            {
                shipDoesntCareSound.play();
                $("#message").html(`Nie udało ci się zniszczyć piratów<br>Ciągnij kartę, atakują ciebie`);
                turn = "pirates_attack_you";
            }
        }
        else if (turn == "invaders_attack_you")
        {
            drawEventCard();

            console.log(attackedBy.eventNumber); // problems are occuring this is very not good
            if (eventDeck.getCurrent().aggression * 2 + month + attackedBy.eventNumber > eventDeck.getCurrent().defensive + defenceMarker.value) // this happens if the invaders are better than you
            {
                fightLostSound.play();
                $("#message").html(`Przegrałeś z bandytami<br>Walcz dalej albo uciekaj`);
                turn = "attack_or_ejump_invaders";
                damageShip();
            }
            else
            {
                shipDoesntCareSound.play();
                $("#message").html(`Bandyci odbili się od statku, ale nadal cię otaczją<br>Zrób coś`);
            }

            turn = "attack_or_ejump_invaders"; // differs from attacking invaders in that you get vectorium after killing pirates and you dont after killing invaders and the police you cant kill if you were curious but i think thats pretty obvious that this is not grand theft auto
        }
        else if (turn == "you_attack_invaders")
        {
            drawEventCard();

            if (eventDeck.getCurrent().aggression + rocketMarker.value > eventDeck.getCurrent().defensive * 2 + attackedBy.eventNumber + month)
            {
                enemyKilledSound.play();
                $("#message").html(`Wygrałeś z bandytami<br>Sprzedaj towar`);
                turn = 6;
            }
            else
            {
                shipDoesntCareSound.play();
                $("#message").html(`Nie udało ci się pokonać bandytów<br>Ciągnij kartę, atakują ciebie`);
                turn = "invaders_attack_you";
            }
        }
        else if (turn == "you_get_fined") // probably works
        {
            policeSound.play();
            drawEventCard();

            illegalsMarker.value = 0;
            illegalsMarker.update(1, false);

            var fine = eventDeck.getCurrent().fineMultiplier * planetDeck.cards[planetMarker.value].police;

            while (vectoriumMarker.value < fine)
            {
                switch (damageShip())
                {
                    case engineMarker:
                        vectoriumMarker.value += 1;
                        break;
                    
                    case defenceMarker:
                        vectoriumMarker.value += 2;
                        break;

                    case cargoMarker:
                        vectoriumMarker.value += 2;
                        break;

                    case rocketMarker:
                        vectoriumMarker.value += 2;
                        break;

                    default:
                        giveUp();
                        break;
                }
            }

            vectoriumMarker.value -= fine;
            vectoriumMarker.update(-1, true);

            $("#message").html(`Wydałeś ${fine} na opłacenie mandatu<br>Sprzedaj towar`);

            turn = 6;
        }
        else if (turn == "e_jumping")
        {
            drawSound.play();
            drawEventCard();

            if (eventDeck.getCurrent().isEJumpSafe)
            {
                $("#message").html(`Uciekaj na inną planetę<br>To się uda!`);
                turn = 41;
            }
            else
            {
                $("#message").html(`To się nie skończy dobrze<br>Uciekaj na inną planetę`);
                turn = "e_pet";
            }
        }
        else
        {
            outputError(turn);
        }
    });

    $("#attack").click(function(){
        console.log(turn);
        if (turn == "attack_or_ejump_pirates")
        {
            fightChosenSound.play();
            turn = "you_attack_pirates";
            $("#message").html(`Teraz to ty atakujesz piratów<br>Ciągnij kartę`);
        }
        else if (turn == "attack_or_ejump_invaders")
        {
            fightChosenSound.play();
            turn = "you_attack_invaders";
            $("#message").html(`Atakujesz bandytów<br>Ciągnij kartę`);
        }
        else
        {
            outputError(turn);
        }
        console.log(turn);
    });

    $("#ejump").click(function(){
        if (turn == "attack_or_ejump_pirates")
        {
            ejumpChosenSound.play();
            $("#message").html(`Uciekasz przed piratami<br>Ciągnij kartę`);
            turn = "e_jumping";
        }
        else if (turn == "attack_or_ejump_invaders")
        {
            ejumpChosenSound.play();
            $("#message").html(`Uciekasz przed bandytami<br>Ciągnij kartę`);
            turn = "e_jumping";
        }
        else
        {
            outputError(turn);
        }
    });
});

