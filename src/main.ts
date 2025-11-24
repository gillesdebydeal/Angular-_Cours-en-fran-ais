
//----------------Angular : Premiers pas------------------------------

// Pour utiliser Angular, vous avez besoin de npm, qui est inclus avec Node.js.

//----------------Vérifier Node.js------------------------------
// Les outils d'Angular (l'interface de ligne de commande et les outils de construction) fonctionnent sous Node.js et utilisent npm pour installer les packages.

// Exécutez ces commandes pour vérifier que Node.js et npm sont installés et présents dans votre PATH :
// node -v
// Ceci affiche la version de Node.js installée, comme ceci :

// v20.x.x
// Angular fonctionne mieux avec la version LTS (Long Term Support) actuelle (18 ou 20).


// Vous pouvez également consulter npm :

// npm -v
// npm est le gestionnaire de paquets de Node.

// Cela affiche votre version npm, comme ceci :

// 10.x.x
// npm devrait être installé automatiquement avec Node.js.


//----------------Installez Angular CLI------------------------------
// L'interface de ligne de commande Angular (Angular CLI) est l'outil officiel pour créer, compiler et déployer des applications Angular.
// L'interface de ligne de commande (CLI) permet de créer des projets, d'exécuter un serveur de développement et de fournir des commandes utiles.
// Installez l'interface de ligne de commande Angular (Angular CLI) globalement :

// npm install -g @angular/cli
// Son installation globale rend la ngcommande disponible partout.

// Vous pouvez également l'utiliser npx sans installation globale.
// Si vous rencontrez des erreurs d'autorisation, utilisez npx ou exécutez votre terminal avec des droits d'administrateur.


//----------------Vérifier l'interface de ligne de commande Angular------------------------------
// Vérifiez l'installation pour vous assurer ng qu'elle figure dans votre PATH et que les versions sont compatibles.

// ng version
// Affiche les versions d'Angular CLI, de Node.js et du package Angular afin que vous puissiez confirmer l'installation :

// Angular CLI: 18.x.x
// Node: 20.x.x
// Package Manager: npm 10.x.x
// PATHest la liste des dossiers dans lesquels votre système recherche des commandes comme ng.

//----------------Créer une application Angular------------------------------
// Créez un projet nommé my-angular-app:

// ng new my-angular-app
// Cela crée les fichiers et dossiers du projet et installe les dépendances.

// Cela peut prendre quelques minutes et vous posera quelques questions (voir les choix recommandés ci-dessous).

// Choix recommandés lorsque le système vous y invite :

// Format de la feuille de style : CSS (vous pouvez la modifier ultérieurement)
// Rendu côté serveur (SSR) : Non pour le moment (vous pouvez l’ajouter ultérieurement avec ng add @angular/ssr)
// Application sans zone : Non pour le moment (vous pourrez modifier ce point ultérieurement ng add @angular/zoneless).
// Autres invites : conserver les valeurs par défaut
// Si vous ne souhaitez pas installer l'interface de ligne de commande globalement, vous pouvez utilisernpx :

// npx @angular/cli@latest new my-angular-app


//----------------Exécuter l'application Angular------------------------------
// cd my-angular-app
// ng serve
// cd accède à votre nouveau dossier de projet.

// ng serve Il lance un serveur de développement local et surveille les modifications.

// La première construction peut prendre une minute.

// ✔ Compiled successfully. ✔ Browser application bundle generation complete.
// Vous pouvez ajouter l' --openoption pour ouvrir automatiquement l'application dans votre navigateur par défaut :

// ng serve --open
// Par défaut, le serveur de développement s'exécute sur http://localhost:4200.


//----------------Application Angular First App1------------------------------

import { CommonModule } from '@angular/common';
import { Component, computed, Directive, EventEmitter, HostBinding, HostListener, Input, OnDestroy, OnInit, Output, signal, inject, Injectable } from '@angular/core';
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter, RouterOutlet, RouterLink, RouterLinkActive, ActivatedRoute, withHashLocation, Router } from '@angular/router';
import { provideHttpClient, HttpClient, withInterceptors, HttpResponse, HttpErrorResponse, HttpRequest, HttpHandlerFn, } from '@angular/common/http';
import { of, throwError, interval } from 'rxjs';
import { JsonPipe } from '@angular/common';
import { map, delay, startWith } from 'rxjs/operators';
import { Pipe, PipeTransform } from '@angular/core';
import { ViewChild, ElementRef, AfterViewInit } from '@angular/core';


// Petit guide rapide : composants

// Un composant est une classe qui contrôle une vue (son modèle).
// Chaque composant possède un sélecteur (par exemple, app-root) que vous placez dans le HTML.
// Le composant racine s'affiche à l'intérieur index.html de 's <app-root>.


@Component({
  selector: 'app-root',
  standalone: true,
  template: `<h1>Hello, {{ name }}!</h1>`
})
class App { name = 'Angular 20'; }

bootstrapApplication(App);

// L'interpolation met à jour automatiquement la vue lorsque la propriété du composant change.

// Conseil : Utilisez des expressions simples.
// Pour optimiser les performances, utilisez les propriétés plutôt que d'appeler directement les méthodes dans les modèles.

// --------------------Fichiers clés dans un espace de travail Angular minimal --------------------------

// src/main.ts- Lance l'application avec bootstrapApplication.
// src/app/app.component.ts- Composant racine (le cas échéant). Vous pouvez également définir la racine directement dans le fichier main.ts.
// src/app/- Là où vous ajoutez vos composants et fonctionnalités.
// src/index.html- Page hôte qui contient <app-root>.
// src/styles.css- Styles globaux pour l'application.
// angular.json- Configuration de l'espace de travail Angular (compilation, déploiement, test).
// package.json- Scripts et dépendances.


// Comment fonctionnent les modèles
// Rendu initial : Angular crée le composant et traite le modèle, en établissant les liaisons entre le DOM et les champs du composant.
// Détection des changements : lors d’événements utilisateur, de minuteurs ou de travaux asynchrones, Angular réévalue les expressions de modèle et met à jour uniquement ce qui a changé.
// Directives : Créer/détruire des vues intégrées (fragments DOM) en fonction de l'état.
// Flux de liaison : l’interpolation/liaison de propriétés transmet les données à la vue. La liaison d’événements capture les événements du navigateur et les renvoie au composant.
// Remarque : L'interpolation échappe au HTML.

// Utilisez les liaisons de propriétés/attributs pour les attributs dynamiques. Cela permet ?.d'éviter les erreurs de valeur nulle.

//----------------Application Angular First App2------------------------------

@Component({
  selector: 'app-root2',
  standalone: true,
  template: `
    <h3>Hello {{ name }}</h3>
    <button (click)="name = 'Angular'">Reset</button>
  `
})
export class App2 {
  name = 'World';
}

bootstrapApplication(App2);

// Exemple expliqué
// {{ name }}L'interpolation lit le namechamp et l'insère sous forme de texte.
// (click)La liaison d'événements met à jour l'état du composant lorsque l'on clique sur le bouton.
// Remarque : Les expressions de modèle s’exécutent dans le contexte du composant.

// Veillez à ce qu'elles soient rapides et sans effets secondaires ; effectuez les opérations dans la classe, et non directement dans le modèle.

// Éléments essentiels du modèle
// Concepts clés :

// Les modèles sont le code HTML qu'Angular génère pour un composant.
// Liaisons : interpolation {{ ... }}, propriété [prop]et événement (event).
// Références de modèle : noms locaux permettant #boxde référencer des éléments ou des directives.
// Les directives structurelles ( *ngIf, *ngFor) modifient la mise en page du DOM.

// <p>Hello {{ name }}</p>
// <img [src]="url" (error)="onMissing()">
// <input #box (input)="save(box.value)">
// <li *ngFor="let item of items; index as i">{{ i }}. {{ item }}</li>

// Explication du code
// {{ name }}: Interpolation de texte.
// [src]: Liaison de propriété pour définir une propriété d'élément.
// (error): Liaison d'événements pour réagir à l'événement d'erreur d'image.
// #boxVariable de référence de modèle ; box.valuelit la valeur d'entrée actuelle.
// *ngFor ... index as iDirective structurelle permettant de boucler avec un index commençant à zéro.



//----------------Modèles Angular : Interpolation App3------------------------------

// Afficher les valeurs des composants avec {{ ... }}.

// Qu'est-ce que l'interpolation ?
// Affiche les valeurs des composants dans le DOM avec des doubles accolades.
// Lisez-le comme : « prenez cette valeur et imprimez-la sous forme de texte ».
// Sens unique uniquement : données → vue (PARENT => ENFANT).
// Quand utiliser l'interpolation
// Afficher les valeurs textuelles et les expressions simples et rapides (sans effets secondaires).
// Utilisez la liaison propriété/attribut pour les attributs dynamiques.
// Concernant le contenu HTML, soyez [innerHTML]prudent.
// {{ expression }}
// {{ expression }}: Évalue le composant et insère le résultat sous forme de texte (échappé HTML).


@Component({
  selector: 'app-root3',
  standalone: true,
  template: `
    <h3>{{ title }}</h3>
    <p>Hello {{ name }}!</p>
    <p>2 + 3 = {{ 2 + 3 }}</p>
    <p>Upper: {{ name.toUpperCase() }}</p>
  `
})
export class App3 {
  title = 'Templates & Interpolation';
  name = 'Angular';
}

bootstrapApplication(App3);

// Exemple expliqué
// Interpolation {{ expression }} : Angular évalue l' expression par rapport au composant et insère le résultat sous forme de texte (échappé en HTML).
// Valeurs des propriétés : {{ title }}et {{ name }}lire les champs des composants.
// Expressions : {{ 2 + 3 }}effectue des calculs arithmétiques ; {{ name.toUpperCase() }}appelle une méthode sur la valeur de chaîne.
// Texte vs HTML : L’interpolation échappe le HTML. Pour afficher du HTML, effectuez la liaison avec [innerHTML]précaution.

// Veillez à la légèreté des expressions : évitez les calculs lourds dans{{ ... }} ; calculez les valeurs dans le composant.
// Texte, pas de HTML : l’interpolation échappe le HTML par mesure de sécurité. Pour insérer du HTML, utilisez cette fonction [innerHTML]avec précaution.
// Aucun effet secondaire : ne modifiez pas l’état à l’intérieur des expressions de modèle. Gardez-les pures.



//----------------Variables de référence de modèle Angular App4------------------------------

// Attribuez aux éléments une variable locale #var et lisez leurs valeurs ou appelez des méthodes.

// Qu'est-ce qu'une variable de référence de modèle ?-------
// Donne un nom local (par exemple, #box) à un élément ou à une instance de directive.
// Permet de lire des valeurs ou d'appeler des méthodes directement dans le modèle.
// Limité au modèle où il est déclaré.

// Quand utiliser les variables de référence de modèle------
// Interactions simples (lire une valeur d'entrée, sélectionner un élément).
// Accédez à l'API des directives/composants dans la vue sans liaisons supplémentaires.
// Pour une logique complexe, utilisez les méthodes et l'état des composants.

//EXEMPLE :
// <input #box (input)="val = box.value">
// <button (click)="box.focus()">Focus</button>

// Explication du code
// #box: Déclare une référence de modèle local à l'instance de l'élément d'entrée.
// Lire la valeur : box.valuerécupère le texte actuel de l'entrée.
// Méthode d'appel : box.focus()appelle la fonction native focus()sur l'entrée.

@Component({
  selector: 'app-root4',
  standalone: true,
  imports: [CommonModule],
  styles: [`
    .toolbar { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; }
    input { padding: 6px 8px; }
  `],
  template: `
    <h3>Template Reference Variables (#var)</h3>
    <div class="toolbar">
      <input #box type="text" placeholder="Type something" (input)="current = box.value" />
      <button (click)="read(box.value)">Read value</button>
      <button (click)="box.focus()">Focus input</button>
      <span style="margin-left:8px;color:#666">length={{ box.value?.length || 0 }}</span>
    </div>
    <p>Current: {{ current || '(empty)' }}</p>
  `
})
export class App4 {
  current = '';
  read(val: string) { this.current = val ?? ''; }
}

bootstrapApplication(App4);

// Exemple expliqué
// #box: Variable de référence de modèle liée à l'instance de l'élément d'entrée.
// Lire une valeur : box.value lit le texte actuel de l'entrée.
// Appeler une méthode : box.focus()appelle la méthode focus de l'entrée.
// État de mise à jour : (input)="current = box.value"copie le texte saisi actuellement dans le currentchamp du composant.
// Portée : La variable existe uniquement dans le modèle où elle est déclarée.


//----------------Navigation sécurisée contre les valeurs nulles (?.) App5 ------------------------------

// Lisez en toute sécurité les valeurs facultatives avec ?. et fournissez des valeurs par défaut avec ??.

// Qu'est-ce que la navigation sécurisée en cas de valeur nulle (?.) ?----
// ?.lit les valeurs potentiellement manquantes sans générer d'erreurs.
// Si un segment quelconque est null ou undefined, le résultat est undefined.
// Améliore la sécurité des chemins d'accès aux propriétés profondes dans les modèles.

// Quand utiliser la navigation sécurisée contre les valeurs nulles----
// Données asynchrones ou optionnelles pour lesquelles certaines propriétés peuvent être absentes.
// Utilisez ?.(et enchaînez éventuellement dans le code) des vérifications verbeuses.
// À combiner avec ?? pour fournir des valeurs par défaut.

@Component({
  selector: 'app-root5',
  standalone: true,
  template: `
    <button (click)="toggle()">Toggle user</button>
    <p>Email: {{ user?.profile?.email || '(none)' }}</p>
  `
})
export class App5 {
  user: { profile?: { email?: string } } | undefined = undefined;
  toggle() {
    this.user = this.user ? undefined : { profile: { email: 'a@example.com' } };
  }
}

bootstrapApplication(App5);

// Exemple expliqué
// Chaînage optionnel (?.) : user?.profile?.emaillit l'email uniquement si l'utilisateur et le profil sont définis ; sinon, l'expression entière est undefined(pas d'erreur).
// Valeur de repli : || '(none)'affiche un espace réservé lorsque l’expression est fausse ; à privilégier ??lorsque vous souhaitez traiter 0 les chaînes vides comme valides.
// Bascule : Cliquer sur « Basculer l'utilisateur » permet d'alterner user entre un utilisateur undefined et un objet pour démontrer un accès sécurisé.
// Fusion nulle (??) : Utilisez a ?? bplutôt que a || blorsque vous souhaitez conserver des valeurs fausses valides comme 0ou ''.



//----------------Qu’est-ce que la micro-syntaxe des directives structurelles ? App6------------------------------

// Utilisez *une notation abrégée pour les directives structurelles ; Angular la développe en <ng-template>.

// Qu’est-ce que la micro-syntaxe des directives structurelles ?----
// *est un raccourci qui se développe en un élément sous-jacent <ng-template>.
// Fournit des variables de contexte (par exemple, index as i, else).
// Angular réécrit *ngIf, *ngFor, etc., en utilisant cette syntaxe.

// Important : Dans Angular 17+, préférez la nouvelle syntaxe de flux de contrôle ( @if, @for, @switch).
// La micro-syntaxe pour *ngIf/ *ngForreste prise en charge pour le code existant. Voir Flux de contrôle .

// Quand utiliser la micro-syntaxe----
// Avec des directives structurelles pour ajouter/supprimer du DOM en fonction de l'état.
// Pour parcourir les listes de manière concise avec *ngFor.
// Utilisez des formes abrégées pour une meilleure lisibilité ; utilisez des formes explicites <ng-template>lorsque cela est nécessaire.

// Exemple
// Utilisez la micro-syntaxe * pour développer les directives structurelles et exposer les variables de contexte :

// <div *ngIf="ok; else other">OK</div>
// <ng-template #other>Not OK</ng-template>
// <li *ngFor="let item of items; index as i">{{ i }} {{ item }}</li>

// Explication du code
// *ngIf="ok; else other": Affiche le bloc lorsque la valeur ok est vraie ; sinon, affiche le #othermodèle.
// *ngFor="...; index as i": Parcourt itemset expose l'index à base zéro comme i.
// *raccourci : Angular réécrit *...dans un sous-jacent <ng-template>.
// Voir le rendu conditionnel pour *ngIfet les listes pour *ngFor, la micro-syntaxe ( index as i, else), et plus d'exemples.

@Component({
  selector: 'app-root6',
  standalone: true,
  imports: [CommonModule],
  template: `
    <button (click)="ok = !ok">Toggle</button>
    <div *ngIf="ok; else other">OK</div>
    <ng-template #other>Not OK</ng-template>
    <ul>
      <li *ngFor="let item of items; index as i">{{ i }} - {{ item }}</li>
    </ul>
  `
})
export class App6 {
  ok = true;
  items = ['A','B','C'];
}

bootstrapApplication(App6);

// Exemple expliqué
// * raccourci : *ngIfet *ngFor sont des raccourcis qu'Angular réécrit en un sous-jacent <ng-template>.
// *ngIf="ok; else other": Affiche le bloc lorsque okla valeur est vraie ; sinon, affiche le modèle référencé par #other.
// *ngFor="let item of items; index as i": Parcourt le tableau items; itemest l'élément courant et iest l'indice à partir de zéro.


//----------------Modèles Angular : ngTemplateOutlet App7------------------------------

// Réutilisez et affichez un modèle référencé avec [ngTemplateOutlet].

// Qu'est-ce que ngTemplateOutlet ?----
// <ng-template>définit un morceau de modèle réutilisable (une « recette »).
// Rendu avec [ngTemplateOutlet].
// Transmettre les valeurs via [ngTemplateOutletContext]et lire avec let-des variables.

// Quand utiliser ngTemplateOutlet----
// Réutiliser les modèles d'interface utilisateur avec des données différentes ou des variations de rendu.
// Utilisez des composants pour une logique complexe et réutilisable.
// Utilisez des modèles pour une réutilisation légère, en lecture seule.

// Conseil : Utilisez-le <ng-container>comme un conteneur logique qui n'ajoute pas d'éléments DOM supplémentaires.----
// Voir aussi : Composants pour la projection de contenu avec <ng-content>.

@Component({
  selector: 'app-root7',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h3>Templates avec ngTemplateOutlet</h3>

    <label>
      Type:
      <select (change)="type = $any($event.target).value">
        <option value="info">info</option>
        <option value="warning">warning</option>
        <option value="success">success</option>
      </select>
    </label>

    <label>
      Message: <input (input)="msg = $any($event.target).value" [value]="msg" />
    </label>

    <ng-container
      [ngTemplateOutlet]="type === 'info' ? infoTpl : (type === 'warning' ? warnTpl : successTpl)"
      [ngTemplateOutletContext]="{ $implicit: msg }">
      
    </ng-container>

    <ng-template #infoTpl let-text>
      <p style="color:royalblue">Info: {{ text }}</p>
    </ng-template>

    <ng-template #warnTpl let-text>
      <p style="color:darkorange">Warning: {{ text }}</p>
    </ng-template>

    <ng-template #successTpl let-text>
      <p style="color:seagreen">Success: {{ text }}</p>
    </ng-template>
  `
})
export class App7 {
  type: 'info' | 'warning' | 'success' = 'info';
  msg = 'Hello';
}

bootstrapApplication(App7);

// Exemple expliqué
// <ng-template>: Définit un bloc de modèle réutilisable (non rendu tant qu'il n'est pas référencé).
// [ngTemplateOutlet]: Choisit le modèle à afficher (ici via une expression ternaire basée sur type).
// [ngTemplateOutletContext]Transmet des valeurs au modèle. La $implicitclé est lue par une let-variable correspondante.
// let-text: Déclare une variable locale à l'intérieur du modèle qui lit la $implicitvaleur à partir du contexte.
// <ng-container>: Un conteneur logique qui ne crée pas d'éléments DOM supplémentaires.


//----------------Instructions de modèle Angular et $event App8------------------------------

// Gérez les événements utilisateur dans le modèle et accédez à l'événement natif via $event.

// Que sont les instructions Template et $event ?----
// Exécuter en réponse aux événements liés à (click), (input), etc.
// À utiliser $eventpour l'objet événement natif.
// Utilisez- $any(...)le pour vous aider avec des types comme target.value.

// Quand utiliser les modèles d'instructions----
// Interactions simples avec l'interface utilisateur et mises à jour d'état à partir d'événements.
// Limitez au maximum la logique du modèle ; déplacez la logique complexe vers la classe du composant.
// Associez-les à des variables de référence de modèle pour des interactions simples.

// <button (click)="count = count + 1">Add</button>
// <input (input)="text = $any($event.target).value">

// Explication du code----
// (click): Associe un gestionnaire de clic qui met à jour l'état du composant.
// $event: L'objet événement natif ; $any($event.target).valuelit le texte d'entrée.

@Component({
  selector: 'app-root8',
  standalone: true,
  template: `
    <button (click)="count = count + 1">Increment</button>
    <input placeholder="Type" (input)="text = $any($event.target).value" [value]="text" />
    <p>Count: {{ count }}</p>
    <p>Text: {{ text || '(empty)' }}</p>
  `
})
export class App8 {
  count = 0;
  text = '';
}

bootstrapApplication(App8);

// Exemple expliqué
// (click)="count = count + 1": Exécute l'instruction dans le contexte du composant lorsque l'utilisateur clique sur le bouton, mettant à jour le countchamp.
// $event: L'objet événement natif. $any($event.target).valuelit le texte d'entrée actuel (converti pour satisfaire TypeScript).
// [value]="text"Liaison de propriété unidirectionnelle qui reflète l'état actuel du composant dans l'élément d'entrée.
// Limitez la logique à une structure simple : effectuez les tâches simples dans le modèle ; déplacez la logique complexe dans les méthodes des composants.


//----------------Alias ​​avec *ngIf App9------------------------------

// Créez un alias local à partir d'une valeur vraie aspour éviter de répéter les expressions.

// Qu'est-ce qu'un alias avec asdans *ngIf?----
// Créez un alias local pour la valeur vraie de la condition.
// Exemple : *ngIf="user as u"utilisez ensuite u à l'intérieur.
// Rend les modèles plus clairs en évitant la répétition des expressions.

// Quand utiliser un alias avec 'as'----
// Lorsque la même expression est référencée plusieurs fois.
// Lors de l'utilisation d'un elsemodèle qui a également besoin de la valeur.
// Pour améliorer la lisibilité et réduire les doublons.
// Les exemples se trouvent sous rendu conditionnel ( *ngIfavec aset else).

@Component({
  selector: 'app-root9',
  standalone: true,
  imports: [CommonModule],
  template: `
    <button (click)="toggle()">Toggle user</button>
    <p *ngIf="user as u; else empty">Hello {{ u.name }}!</p>
    <ng-template #empty>No user</ng-template>
  `
})
export class App9 {
  user: { name: string } | null = { name: 'Ada' };
  toggle() { this.user = this.user ? null : { name: 'Ada' }; }
}

bootstrapApplication(App9);

// Exemple expliqué
// *ngIf="user as u": Lorsque userla valeur est vraie, créez un alias local u qui contient la valeur de user.
// Utilisation d'alias : À l'intérieur du bloc, utilisez u.name plutôt que de répéter user.name.
// else empty: Lorsque la valeur user est fausse, afficher le modèle référencé par #empty.
// toggle()Le bouton permet de basculer user entre null un objet et un autre pour illustrer les deux chemins possibles.


//----------------Les pipes dans les modèles (|) App10------------------------------

// Mettez en forme et transformez les valeurs en ligne à l'aide de l'opérateur  |.

// Que sont les barres verticales (|) dans les modèles ?----
// Transformer les valeurs à afficher à l'aide de l' |opérateur.
// Accepter les arguments optionnels (par exemple, les formats, les paramètres régionaux).
// Plusieurs tuyaux peuvent être raccordés en série.

// Quand utiliser les tuyaux ----
// Mettez en forme les dates, les nombres et le texte directement dans le modèle.
// Utilisez des tuyaux purs pour optimiser les performances.
// Déplacez la logique complexe ou ayant des effets secondaires vers le composant.

// {{ amount | currency:'USD' }}


// {{ amount | currency:'USD' }}: Formate en dollars américains à l'aide du CurrencyPipeamount intégré .

@Component({
  selector: 'app-root10',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h3>Built-in pipes</h3>
    <p>Today: {{ today | date:'yyyy-MM-dd' }}</p>
    <p>Name: {{ name | uppercase }}</p>
    <p>Chained: {{ ratio | percent:'1.0-2' | uppercase }}</p>
  `
})
export class App10 {
  today = new Date();
  name = 'Ada Lovelace';
  ratio = 0.756;
}

bootstrapApplication(App10);

// Exemple expliqué
// date:'yyyy-MM-dd': Formate le texte today Date en utilisant la chaîne de format fournie (année-mois-jour). 
// Les paramètres régionaux par défaut s'appliquent sauf indication contraire.
// uppercase: Transforme la valeur de la chaîne nameen majuscules.
// percent:'1.0-2': Formats ratioen pourcentage avec digitsInfo( minInteger.minFraction-maxFraction): 1 chiffre entier, 0–2 chiffres fractionnaires.
// Enchaînement : les barres verticales s’exécutent de gauche à droite. ratio | percent:'1.0-2' | uppercase
// La première instruction formate une chaîne de caractères représentant un pourcentage, puis la met en majuscules.



//----------------Attribute Binding with attr. App11------------------------------

// Lier aux attributs HTML [attr.name] lorsqu'aucune propriété DOM n'existe.

// Qu'est-ce que la liaison d'attributs avec attr. ?----
// Utiliser [attr.name]pour définir les attributs HTML.
// Pour les attributs qui ne correspondent pas à des propriétés DOM (par exemple, ARIA, colspan).
// À ne pas confondre avec la cession de biens.

// Quand utiliser la liaison d'attributs----
// Lorsqu'aucune propriété DOM correspondante n'existe.
// Utilisez la liaison de propriétés pour les propriétés d'éléments normales.
// Commun avec les attributs ARIA et les attributs de table comme colspan.

// <button [attr.aria-label]="label">Click</button>

// Explication du code
// [attr.aria-label]: Définit l' aria-labelattribut HTML en utilisant la valeur du composant.
// attr.: Privilégier attr.lorsqu'il n'existe aucune propriété DOM correspondante (par exemple, ARIA, colspan).
// Propriété vs attribut : Pour les propriétés d’élément normales, utilisez la liaison de propriété (par exemple, [disabled]), et non attr..

@Component({
  selector: 'app-root11',
  standalone: true,
  template: `
    <h3>Attribute binding (attr.)</h3>
    <button [attr.aria-label]="label" (click)="toggle()">Toggle label</button>
    <table border="1" style="margin-top:8px">
      <tr><th>A</th><th>B</th><th>C</th></tr>
      <tr><td [attr.colspan]="wide ? 2 : 1">Row 1</td><td>Cell</td><td>Cell</td></tr>
    </table>
  `
})
export class App11 {
  wide = true;
  get label() { return this.wide ? 'Table is wide' : 'Table is narrow'; }
  toggle() { this.wide = !this.wide; }
}

bootstrapApplication(App11);

// Exemple expliqué
// [attr.aria-label]="label": Lie l' attribut aria-label HTML à la chaîne renvoyée par le labelgetter du composant.
// [attr.colspan]="wide ? 2 : 1"Définit colspanl'attribut de la cellule du tableau en fonction de son état. 
// À utiliser attr.car colspanil s'agit d'un attribut et non d'une simple propriété DOM.
// get label(): Calcule une chaîne descriptive à partir de la widevaleur actuelle.
// toggle(): Effectue des basculements widepour mettre à jour à la fois l'étiquette et l'étendue de la cellule.


//----------------TrackBy avec *ngFor. App12------------------------------

// Gardez vos listes rapides et stables en identifiant les éléments avec une clé unique via trackBy.

// Que représente TrackBy avec *ngFor ?----
// Définit comment Angular identifie les éléments de la liste.
// Permet la réutilisation des nœuds DOM lorsque des éléments sont déplacés, insérés ou supprimés.
// Renvoie généralement un identifiant unique pour chaque élément.

// Quand utiliser TrackBy----
// Listes fréquemment réorganisées, complétées ou supprimées.
// Pour éviter les rendus inutiles et améliorer les performances.
// Lorsque les articles possèdent des identifiants stables et uniques.
// Détails et exemples : Listes ( *ngFor, trackBy).

type Item = { id: number; name: string };

@Component({
  selector: 'app-root12',
  standalone: true,
  imports: [CommonModule],
  template: `
    <button (click)="shuffle()">Shuffle</button>
    <ul>
      <li *ngFor="let it of items; trackBy: trackById">{{ it.id }} - {{ it.name }}</li>
    </ul>
  `
})
export class App12 {
  items: Item[] = [
    { id: 1, name: 'Alpha' },
    { id: 2, name: 'Beta' },
    { id: 3, name: 'Gamma' }
  ];
  shuffle() {
    this.items = [...this.items].reverse();
  }
  trackById(_i: number, it: Item) { return it.id; }
}

bootstrapApplication(App12);

// Exemple expliqué
// *ngFor ... trackBy: trackById : Permet trackByIdde donner à chaque élément une identité stable afin qu'Angular puisse 
// réutiliser les nœuds DOM lorsque l'ordre de la liste change.
// trackById(index, item) : Renvoie la clé unique d'un élément. Ici, elle renvoie la valeur item.idindépendamment de index.
// shuffle() : Inverse le tableau pour démontrer qu'avec trackBy, Angular déplace les nœuds DOM existants au lieu de les détruire et de les recréer.


//----------------Composants Angular------------------------------

// Les composants sont les éléments constitutifs des applications Angular. Chaque composant contrôle une vue (son modèle).

// Éléments essentiels des composants----
// Créez des blocs d'interface utilisateur réutilisables à l'aide de composants.
// @Componentrelie le sélecteur, le modèle, les styles et la logique ; utilisez le sélecteur (par exemple, <hello-comp>) dans les modèles.
// Communiquer avec les parents via @Input()et @Output().
// Contenu parent du projet avec <ng-content>.

// @Component({ selector: 'hello-comp' })
// <hello-comp></hello-comp>

// Remarque : Voir aussi : Liaison de données , Événements , Modèles . Pour les interfaces utilisateur à la demande, voir Composants dynamiques ( createComponent(), *ngComponentOutlet).

// Anatomie d'un composant----
// Sélecteur : la balise que vous placez dans les modèles (par exemple, <app-root>).
// Modèle et styles : fichiers intégrés ou externes.
// Autonome : définir standalone: trueet importer les dépendances dans imports.

// import { Component } from '@angular/core';

// @Component({
//   selector: 'hello-comp',
//   standalone: true,
//   imports: [],
//   styles: [`:host { display: block; }`],
//   template: `<p>Hello!</p>`
// })
// export class HelloComponent {}


//----------------Entrée des composants @Input App13------------------------------

// Transmettre des données du parent à l'enfant avec @Input().
// Liez à partir du modèle parent avec [prop](par exemple, [name]="parentValue").
// Flux unidirectionnel : parent → child.
// Fournissez des valeurs par défaut et des types clairs pour les modèles prévisibles.

// @Input() name: string;
// <hello-comp [name]="parentValue"></hello-comp>

// Exemple----
// Transmettre des données d'un parent à un enfant avec @Input()et lier avec [prop]:

@Component({
  selector: 'hello-comp',
  standalone: true,
  template: `<p>Hello {{ name }} from child!</p>`
})
export class HelloComponent {
  @Input() name = '';
}

@Component({
  selector: 'app-root13',
  standalone: true,
  imports: [HelloComponent],
  template: `
    <h3>Parent Component</h3>
    <hello-comp [name]="user"></hello-comp>
  `
})
export class App13 {
  user = 'Angular';
}

bootstrapApplication(App13);

// Exemple expliqué
// @Input() name: Déclare une propriété d'entrée sur le composant enfant.
// [name]="user": Lie la valeur du parent userà l' nameentrée de l'enfant.
// Flux unidirectionnel : Flux de données parent → child. Pour mettre à jour l’état du parent, émettez une sortie depuis l’enfant.

// Remarques :
// Input names matter:Le modèle est lié au nom de la propriété (ou à un alias si vous en fournissez un).
// Don't mutate inputs:Évitez de modifier les objets d'entrée dans les enfants ; émettez un événement et laissez le parent se mettre à jour.


//----------------Sortie des composants @Output ------------------------------
// Sortie des composants
// Notifier le parent des événements avec @Output().
// Émettre via EventEmitter<T>; le parent écoute avec (event)="handler($event)".
// Envoyez des charges utiles simples et bien typées.
// @Output() saved = new EventEmitter<number>();
// <child-comp (saved)="onSaved($event)"></child-comp>
// Exemple
// Émettre des événements provenant d'un enfant @Output()et écouter ceux du parent :

@Component({
  selector: 'counter-button',
  standalone: true,
  template: `
    <button (click)="inc()">Clicked {{ count }} times</button>
  `
})
export class CounterButton {
  @Input() step = 1;
  @Output()
  /** @type {import('@angular/core').EventEmitter<number>} */
  clicked = new EventEmitter();
  count = 0;
  inc() {
    this.count += this.step;
    this.clicked.emit(this.count);
  }
}

@Component({
  selector: 'app-root14',
  standalone: true,
  imports: [CounterButton],
  template: `
    <h3>Component Output</h3>
    <counter-button [step]="2" (clicked)="onChildClicked($event)"></counter-button>
    <p>Parent received: {{ lastCount }}</p>
  `
})
export class App14 {
  lastCount = 0;
  /** 
   * @param {number} n 
   */
  onChildClicked(n: number) {
    this.lastCount = n;
  }
}

bootstrapApplication(App14);

// Exemple expliqué
// @Output() clicked = new EventEmitter<number>(): Déclare une sortie qui émet un nombre vers le parent.
// (clicked)="onChildClicked($event)"Le parent écoute l' clickedévénement et $eventconserve le numéro émis.
// count/stepL'enfant est incrémenté countet stepémet le total mis à jour.
// Remarque : Utilisez les sorties pour notifier les actions ; conservez la récupération des données et les autres effets secondaires dans les services.


//----------------Projection de contenu App15------------------------------

// Afficher le contenu fourni par le composant parent à l'intérieur d'un composant enfant.
// Marquez les points d'insertion avec <ng-content>.

// À utiliser select pour cibler des emplacements spécifiques (par exemple, titre ou corps).

// <ng-content></ng-content>
// <ng-content select="[card-title]"></ng-content>

// Exemple
// Projetez le contenu parent dans un composant enfant à l'aide <ng-content>d'emplacements :

@Component({
  selector: 'w3-card',
  standalone: true,
  styles: [`
    .card { border: 1px solid #ccc; border-radius: 8px; padding: 12px; max-width: 360px; }
    .card-header { font-weight: 600; margin-bottom: 6px; }
    .card-body { color: #333; }
  `],
  template: `
    <div class="card">
      <div class="card-header"><ng-content select="[card-title]"></ng-content></div>
      <div class="card-body"><ng-content></ng-content></div>
    </div>
  `
})
export class CardComponent {}

@Component({
  selector: 'app-root15',
  standalone: true,
  imports: [CardComponent],
  template: `
    <h3>Content Projection (ng-content)</h3>

    <w3-card>
      <span card-title>Welcome</span>
      <p>Project any markup into a reusable shell component.</p>
    </w3-card>

    <br>

    <w3-card>
      <span card-title>Another Card</span>
      <ul>
        <li>Works with lists</li>
        <li>Images, buttons, etc.</li>
      </ul>
    </w3-card>
  `
})
export class App15 {}

bootstrapApplication(App15);

// Exemple expliqué
// <ng-content>: Projette le contenu parent dans le modèle du composant enfant.
// select="[card-title]": Définit un emplacement nommé ; seuls les éléments possédant cet card-titleattribut y sont projetés.
// Emplacement par défaut : Non qualifié <ng-content>affiche tout le contenu projeté restant.
// Remarque : Définissez et documentez les créneaux de projection afin <ng-content select>que les consommateurs sachent ce qu'ils doivent transmettre.



//----------------Crochets de cycle de vie / Lifecycle Hooks App15b------------------------------
// Initialisation : À utiliser ngOnInit pour les configurations nécessitant la résolution de liaisons.
// Nettoyage : À utiliser ngOnDestroy pour nettoyer les minuteurs/abonnements.
// D'autres crochets incluent ngOnChanges, ngAfterViewInit, etc.

@Component({ 
  selector: 'app-rootApp15b', 
  standalone: true, 
  template: `<p>Lifecycle</p>` 
})
export class App15b implements OnInit, OnDestroy {
  intervalId: any;
  ngOnInit() {
    this.intervalId = setInterval(() => {/* ... */}, 1000);
  }
  ngOnDestroy() {
    clearInterval(this.intervalId);
  }
}

bootstrapApplication(App15b);


//----------------Angular Data Binding / la liaison de données App16------------------------------

// Data binding connects your component's state to the template.

// Data Binding Essentials----
// Connect component state and template markup.
// Use interpolation for text, property binding for DOM properties, and event binding for user actions.
// Use two-way binding for form inputs that both display and update state.
// Bind attributes with [attr.*], and classes/styles with [class.*]/[style.*].

// Associer l'état du composant et le balisage du modèle.
// Utilisez l'interpolation pour le texte, la liaison de propriétés pour les propriétés DOM et la liaison d'événements pour les actions de l'utilisateur.
// Utilisez la liaison bidirectionnelle pour les champs de formulaire qui affichent et mettent à jour l'état.
// Liez les attributs avec [attr.*], et les classes/styles avec [class.*]/ [style.*].


// {{ value }}
// [prop]="value"
// (event)="handler($event)"
// [(ngModel)]="value"
// Notes:

// Remarques :
// Voir aussi : Modèles pour les bases de l’interpolation, Événements pour la gestion des entrées utilisateur et Rendu conditionnel pour afficher/masquer le contenu en fonction de l’état.
// Pour une liaison bidirectionnelle avec ngModel, importez FormsModule.

// Basic Data Binding----
// Interpolation: {{ value }} prints text.
// Property binding: [prop]="value" sets element/DOM properties.
// Event binding: (event)="handler($event)" listens to user actions.

// Interpolation: {{ value }}imprime du texte.
// Property binding: [prop]="value"définit les propriétés de l'élément/DOM.
// Event binding: (event)="handler($event)"écoute les actions de l'utilisateur.

// {{ name }}
// [value]="name"
// (input)="name = $any($event.target).value"

// Example
// Bind values and handle events to keep the view in sync with component state:
//Liez les valeurs et gérez les événements pour que la vue reste synchronisée avec l'état du composant :

@Component({
  selector: 'app-root16',
  standalone: true,
  template: `
    <h3>Data Binding</h3>
    <input [value]="name" (input)="name = $any($event.target).value" placeholder="Type your name">
    <p>Hello {{ name }}!</p>
    <button (click)="count = count + 1">Clicked {{ count }} times</button>
    <button [disabled]="isDisabled">Can't click me</button>
  `
})
export class App16 {
  name = 'Angular';
  count = 0;
  isDisabled = true;
}

bootstrapApplication(App16);

// Exemple expliqué
// L'interpolation  {{ name }} affiche la namevaleur actuelle sous forme de texte.
// [value]="name"La liaison de propriété définit la valeur de l'entrée à partir de l'état du composant.
// (input)="name = $any($event.target).value": Mise à jour de la liaison d'événements nameà partir du texte actuel de l'entrée.
// (click)="count = count + 1"Incrémente la countvaleur du champ lorsque l'on clique sur le bouton.
// [disabled]="isDisabled"Désactive le bouton lorsque isDisabledla condition est vraie.
// Remarques :

// Keep expressions light:Évitez les tâches lourdes dans {{ ... }}; effectuez les calculs dans le composant.
// No side effects:Ne modifiez pas l'état et n'appelez pas de fonctions modifiant l'état à l'intérieur des liaisons.
// Accessibility:Si vous désactivez des éléments, expliquez pourquoi (par exemple, à l'aide d'un texte d'aide ou d'une directive ARIA) afin d'éviter toute confusion chez les utilisateurs.


//----------------Two-way Binding App17------------------------------

// Synchroniser le modèle et le composant : page ↔ composant.
// À utiliser [(ngModel)]pour les contrôles de formulaire.
// Conceptuellement égal à [value]+ (input).
// Nécessite FormsModule.

// <input [(ngModel)]="name">
// Exemple
// Utiliser [(ngModel)]pour lire et mettre à jour les valeurs du formulaire :

@Component({
  selector: 'app-root17',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <h3>Two-way Binding (ngModel)</h3>

    <label>
      Name: <input [(ngModel)]="name" placeholder="Type your name" />
    </label>

    <label style="margin-left:12px">
      Favorite:
      <select [(ngModel)]="favorite">
        <option value="Angular">Angular</option>
        <option value="TypeScript">TypeScript</option>
        <option value="JavaScript">JavaScript</option>
      </select>
    </label>

    <p>Hello {{ name || 'friend' }}!</p>
    <p>Favorite: {{ favorite }}</p>
  `
})
export class App17 {
  name = 'Angular';
  favorite = 'Angular';
}

bootstrapApplication(App17);

// Exemple expliqué
// [(ngModel)]="name": La liaison bidirectionnelle relie l'entrée au namechamp (nécessite FormsModule).
// [(ngModel)]="favorite": Maintient la synchronisation entre le champ selectet le champ.favorite
// Concept : Équivalent à un câblage [value]supplémentaire (input)sous le capot.
// Remarque : [(ngModel)] ne fonctionnera pas à moins que le  fichier FormsModule ne soit importé.


//----------------Attribute Binding App18------------------------------

// Liaison d'attributs
// Certaines valeurs sont des attributs, et non des propriétés DOM (par exemple, colspan).
// À utiliser [attr.*]lorsqu'aucune propriété n'existe.
// Utilisez [class.*]-le [style.*]pour les classes et les styles.

// [attr.colspan]="span"
// [class.active]="isActive"
// [style.color]="color"

// Exemple
// Lier les attributs, les classes et les styles à partir de l'état du composant :

@Component({
  selector: 'app-root18',
  standalone: true,
  imports: [CommonModule],
  styles: [`
    table { border-collapse: collapse; margin-top: 10px; }
    th, td { border:1px solid #ccc; padding:8px 10px; }
    .toolbar { display:flex; gap:10px; align-items:center; }
  `],
  template: `
    <h3>Attribute Binding (attr.*)</h3>

    <div class="toolbar">
      <label>Colspan: <input type="range" min="1" max="3" [value]="span" (input)="span = +$any($event.target).value"> {{ span }}</label>
      <label>Title: <input [value]="title" (input)="title = $any($event.target).value"></label>
    </div>

    <table [attr.title]="title">
      <thead>
        <tr><th>A</th><th>B</th><th>C</th></tr>
      </thead>
      <tbody>
        <tr>
          <td [attr.colspan]="span" style="background:#f9fbff">colspan={{ span }}</td>
          <td *ngIf="span < 2">B</td>
          <td *ngIf="span < 3">C</td>
        </tr>
      </tbody>
    </table>
  `
})
export class App18 {
  span = 1;
  title = 'Data table';
}

bootstrapApplication(App18);

// Exemple expliqué
// [attr.title]="title"title: Définit l' attribut de la table à partir du titlechamp.
// [attr.colspan]="span": Lie l'attribut de la cellule colspanau nombre dans span.
// Saisie de plage : s’ajuste spanpar lecture$event.target.value ; le modèle reflète la modification.
// Cellules conditionnelles : *ngIfaffiche/masque des colonnes supplémentaires en fonction de la valeur actuelle span.
// Remarque : Utilisez la liaison de propriétés lorsqu'elle est disponible ; 
// utilisez-la [attr.*]uniquement lorsqu'aucune propriété n'existe (par exemple, colspan).



//----------------Directives Angular ------------------------------

// Les directives ajoutent un comportement aux éléments et composants existants.

// Directives essentielles----
// Ajouter un comportement aux éléments avec @Directiveet un sélecteur.
// Les directives structurelles ( *ngIf, *ngFor) ajoutent/suppriment du DOM.
// Les directives d'attribut ( [ngClass], personnalisées [w3X]) modifient l'apparence/le comportement sans créer/supprimer de nœuds.
// La syntaxe étoile ( *) est un sucre qui se développe en <ng-template>.
// Exposez les entrées de directive avec @Input(); alias avec @Input('alias')pour lier via [alias].

// *ngIf="condition"
// *ngFor="let item of items"
// @Directive({ selector: '[w3Highlight]' })
// <div w3Highlight></div>

// Remarques :
// Voir aussi : Modèles , Liaison de données , Rendu conditionnel et Listes .

// Directives de base----
// *ngIfAffiche/masque le contenu en fonction d'une condition.
// *ngForrépète un bloc pour chaque élément de la liste.
// Activez ou désactivez un indicateur pour ajouter/supprimer la liste ; affichez les éléments avec *ngFor.

// <p *ngIf="items.length > 0">We have {{ items.length }} items</p>
// <li *ngFor="let item of items">{{ item }}</li>

//Exemple :

@Component({
  selector: 'app-root19',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h3>Directives</h3>
    <p *ngIf="items.length > 0">We have {{ items.length }} items</p>
    <ul>
      <li *ngFor="let item of items">{{ item }}</li>
    </ul>
    <button (click)="toggle()">Toggle Items</button>
  `
})
export class App19 {
  show = true;
  get items() { return this.show ? ['Angular', 'Components', 'Directives'] : []; }
  toggle() { this.show = !this.show; }
}

bootstrapApplication(App19);

// Exemple expliqué
// *ngIf : Ajoute/supprime le paragraphe du DOM lorsque la condition est vraie/fausse.
// *ngFor : Répète le <li>bloc pour chaque élément dans items.
// Bascule : Le bouton bascule show, ce qui modifie le itemsgetter calculé.
// Remarques :

// CommonModule requis : Importez-le CommonModulelors de l’utilisation de directives intégrées dans des composants autonomes.
// La syntaxe avec étoile est un sucre : *ngIf / *ngForse développe en<ng-template> ; les nœuds DOM apparaissent/disparaissent réellement.
// Évitez les opérations lourdes dans les modèles : n’appelez pas de fonctions coûteuses dans les modèles *ngFor. Effectuez plutôt les calculs dans le composant. Pour les longues listes, consultez la documentation sur les listes et utilisez les fonctions appropriées trackBy.
// Une directive structurelle par élément hôte : ne placez pas deux *directives sur le même élément. Encadrez-en une <ng-container>si nécessaire.

//----------------ngIf avec else App20------------------------------

// Indiquez un modèle *ngIf de repli avec else.
// Utilisez then/else la syntaxe permettant de rendre les deux branches explicites.
// Angular ajoute/supprime entièrement des blocs DOM.

// <ng-container *ngIf="loggedIn; else loggedOut"></ng-container>
// <ng-template #loggedOut>...</ng-template>

// <ng-container *ngIf="hasAccess; then accessTpl; else noAccessTpl"></ng-container>

//Exemple 

@Component({
  selector: 'app-root20',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h3>ngIf with else</h3>

    <button (click)="loggedIn = !loggedIn">
      {{ loggedIn ? 'Log out' : 'Log in' }}
    </button>

    <ng-container *ngIf="loggedIn; else loggedOut">
      <p>Welcome back, {{ user }}!</p>
    </ng-container>

    <ng-template #loggedOut>
      <p>Please log in to continue.</p>
    </ng-template>

    <hr>

    <h4>ngIf then/else syntax</h4>
    <button (click)="hasAccess = !hasAccess">
      Toggle Access ({{ hasAccess ? 'granted' : 'denied' }})
    </button>

    <ng-container *ngIf="hasAccess; then accessTpl; else noAccessTpl"></ng-container>

    <ng-template #accessTpl>
      <p style="color: seagreen">Access granted.</p>
    </ng-template>
    <ng-template #noAccessTpl>
      <p style="color: crimson">Access denied.</p>
    </ng-template>
  `
})
export class App20 {
  loggedIn = false;
  user = 'Angular User';
  hasAccess = true;
}

bootstrapApplication(App20);

// Exemple expliqué
// *ngIf ... else : Affiche le bloc principal lorsque la condition est vraie ; sinon, affiche le modèle référencé par #loggedOut.
// then/else : Le  formulaire  then/else explicite les deux branches via des modèles nommés.
// État : Les boutons permettent de basculer loggedIn et hasAccess de présenter les deux branches.
// Remarques :

// Références de modèle : Les #refréférences que vous transmettez à else/ thenfont référence à un modèle <ng-template>.
//  N'oubliez pas que ce code n'existera pas dans le DOM tant qu'il n'aura pas été rendu.
// Évitez le DOM superflu : utilisez- <ng-container>le pour structurer les groupes sans ajouter d’éléments supplémentaires.


//----------------Attribute Directive (hover highlight /surlignage au survol ) App21------------------------------

// S'exécute sur un élément existant (aucun DOM créé/détruit).
// Modifie l'apparence ou le comportement (par exemple, ajoute des styles, des classes, des attributs).
// Exemples d'utilisation @HostBinding pour @HostListener définir l'arrière-plan au survol.
// @Directive({ selector: '[w3Highlight]' })
// <div [w3Highlight]="'lightyellow'">Hover me</div>

//Exemple 

@Directive({
  selector: '[w3Highlight]',
  standalone: true
})
export class HighlightDirective {
  @Input('w3Highlight') highlightColor = 'lightyellow';
  @HostBinding('style.transition') transition = 'background-color 150ms ease-in-out';
  @HostBinding('style.backgroundColor') bg = '';

  @HostListener('mouseenter') onEnter() { this.bg = this.highlightColor; }
  @HostListener('mouseleave') onLeave() { this.bg = ''; }
}

@Component({
  selector: 'app-root21',
  standalone: true,
  imports: [CommonModule, HighlightDirective],
  styles: [`
    .box { padding: 10px; border: 1px dashed #bbb; border-radius: 6px; }
  `],
  template: `
    <h3>Attribute Directive (highlight)</h3>
    <p>Passe la souris sur le premier bloc et observe </p>
    <div class="box" [w3Highlight]="'lightyellow'">je m'illumine quand on passe sur moi</div>
    <div class="box" style="margin-top:8px">Je ne change pas</div>
  `
})
export class App21 {}

bootstrapApplication(App21);

// Exemple expliqué
// [w3Highlight]="'lightyellow'" : Transmet une couleur à la directive via son alias d'entrée.
// @HostBinding : Lie les style.backgroundColorpropriétés de l'élément et de la transition à partir des champs de la directive.
// @HostListener : Réagit à mouseenter/ mouseleavepour définir/effacer la couleur d'arrière-plan.
// Remarques :

// Conflits de sélecteurs : utilisez des sélecteurs spécifiques pour les directives personnalisées (par exemple, [w3Highlight]) afin d’éviter les conflits avec d’autres bibliothèques.
// Performances : Limitez la taille des écouteurs hôtes ; évitez les tâches synchrones lourdes dans @HostListenerles gestionnaires.



//----------------Événements Angular / Angular Events App22------------------------------

// Les événements permettent à votre modèle de réagir aux actions de l'utilisateur.

// Event Binding Essentials----
// Associez-le (event)pour exécuter une méthode de composant ; $eventil s'agit de l'événement natif.
// Utilisez des événements DOM courants comme (click), (input), et des filtres clés comme (keyup.enter).
// Gestionnaires d'anti-rebond pour limiter la charge lors d'entrées rapides.
// Remontée en cascade : Les événements enfants remontent à la surface ; appelez-les $event.stopPropagation()en cas de besoin.

// <button (click)="onClick()">Click</button>
// <input (input)="onInput($event)" (keyup.enter)="submit()">
// <div (click)="onParentClick()">
//   <button (click)="onChildClick($event)">Child</button>
// </div>

// Événements de base----
// Gâchette permettant (click)de mettre à jour l'état du composant.
// Lire les valeurs d'entrée à partir de $event.target(caster ou utiliser $anysi nécessaire).
// Suivez la dernière touche pressée via (keyup).

// <button (click)="increment()">Click me</button>
// <input (input)="onInput($event)" (keyup)="lastKey = $any($event).key">

// Exemple
// Gérer les événements courants et maintenir l'état du composant synchronisé avec les entrées de l'utilisateur :

@Component({
  selector: 'app-root22',
  standalone: true,
  template: `
    <h3>Events</h3>
    <p>Count: {{ count }}</p>
    <button (click)="increment()">Click me</button>

    <div style="margin-top:12px">
      <input placeholder="Type..." (input)="onInput($event)" (keyup)="lastKey = $any($event).key">
      <p>Value: {{ value }}</p>
      <p>Last key: {{ lastKey }}</p>
    </div>
  `
})
export class App22 {
  count = 0;
  value = '';
  lastKey = '';

  increment() { this.count++; }
  onInput(e: Event) { this.value = (e.target as HTMLInputElement).value; }
}

bootstrapApplication(App22);

// Exemple expliqué
// (click)="increment()": Appelle la méthode du composant pour augmenter le count.
// (input)="onInput($event)": Lit le texte actuel de l'entrée $event.target.value et le stocke dans value.
// (keyup)="lastKey = $any($event).key": Enregistre la dernière touche pressée dans lastKey.
// Affichage : {{ count }}, {{ value }}, et {{ lastKey }}afficher les champs des composants.

// Remarques :
// Limitez la taille des gestionnaires : effectuez le minimum de travail dans les gestionnaires d’événements ; 
// déléguez les tâches lourdes aux services.
// Saisissez l'événement : Limitez $event ou utilisez cette option $any($event.target)lors de la lecture des entrées.
// Propagation/par défaut : Utilisez $event.stopPropagation()/ $event.preventDefault()lorsque nécessaire.


//----------------Event Filtering (keyup.enter) // Filtrage des événements (touche enfoncée.entrée) App23------------------------------

// Utilisez des alias de touches pour exécuter des gestionnaires uniquement sur des touches spécifiques (par exemple, Entrée).
// Maintenez la réactivité de l'interface utilisateur en mettant à jour l'état lors d'événements filtrés.

// <input (keyup.enter)="add()" (keyup)="lastKey = $any($event).key">

// Exemple
//Filtrer les événements clavier avec des alias de touches commekeyup.enter :

@Component({
  selector: 'app-root23',
  standalone: true,
  imports: [CommonModule],
  styles: [`
    .toolbar { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; }
    ul { margin-top: 10px; }
    li { line-height: 1.8; }
    input[type="text"] { padding: 6px 8px; }
  `],
  template: `
    <h3>Event Filtering (keyup.enter)</h3>

    <div class="toolbar">
      <input type="text" placeholder="Add item and press Enter"
             [value]="draft"
             (input)="draft = $any($event.target).value"
             (keyup)="lastKey = $any($event).key"
             (keyup.enter)="add()">
      <button (click)="add()">Add</button>
      <button (click)="clear()" [disabled]="items.length === 0">Clear</button>
      <span style="margin-left:8px;color:#666">Last key: {{ lastKey }}</span>
    </div>

    <ul>
      <li *ngFor="let it of items; let i = index">{{ i + 1 }}. {{ it }}</li>
    </ul>
  `
})
export class App23 {
  draft = '';
  lastKey = '';
  items = ['Acheter du lait', 'Apprendre Angular'];

  add() {
    const v = (this.draft || '').trim();
    if (!v) return;
    this.items = [...this.items, v];
    this.draft = '';
  }
  clear() { this.items = []; }
}

bootstrapApplication(App23);

// Exemple expliqué
// (keyup.enter)="add()": S'exécute uniquement lorsque la touche Entrée est enfoncée, ajoutant le brouillon actuel.
// [value]="draft"/ : Assure la synchronisation entre (input)l'élément de saisie et le champ.draft
// Liste : Les nouveaux éléments sont ajoutés de manière immuable et affichés avec*ngFor ; lastKeyindique la dernière touche pressée.
// Boutons : « Ajouter » et « Effacer » appellent des méthodes du composant pour mettre à jour l’état de la liste.
// Remarques :

// Utilisez les alias de touches : utilisez-les (keyup.enter)au lieu de vérifier manuellement les codes de touches.
// Mises à jour immuables : ajoutez/supprimez des éléments avec de nouvelles références de tableau (par exemple, spread) pour que la détection des changements reste prévisible.



//----------------Debounced Input //Entrée décalée App24------------------------------

// Retardez les mises à jour jusqu'à ce que la saisie s'interrompe afin d'éviter un travail excessif.
// Utilisez setTimeout RxJS pour amortir les changements d'entrée.

// // Pseudo
// handle: any;
// onInput(e) {
//   clearTimeout(handle);
//   handle = setTimeout(() => doWork(e), 400);
// } 

// Exemple
// Réduction du rebond des entrées utilisateur pour diminuer la charge lors d'une saisie rapide :

@Component({
  selector: 'app-root24',
  standalone: true,
  template: `
    <h3>Debounced Input</h3>
    <input type="text" placeholder="Type here" (input)="onInput($event)">
    <p>Immediate: {{ immediate }}</p>
    <p>Debounced (400ms): {{ debounced }}</p>
  `
})
export class App24 {
  immediate = '';
  debounced = '';
  private handle: any;

  onInput(e: Event) {
    const v = (e.target as HTMLInputElement)?.value ?? '';
    this.immediate = v;
    clearTimeout(this.handle);
    this.handle = setTimeout(() => this.debounced = v, 400);
  }
}

bootstrapApplication(App24);

// Exemple expliqué
// Immédiate vs différée :  mises à jour immediate à chaque saisie ; debouncedmises à jour après 400 ms sans saisie.
// onInput(e): Lit e.target.value, définit immediate, efface tout minuteur en attente et planifie un nouveau délai d'expiration à définir debounced.
// Gestionnaire de minuterie : handlestocke l’identifiant du délai d’expiration afin qu’il puisse être effacé lors de la prochaine frappe au clavier.

// Remarques :
// Nettoyage des minuteurs : Effacez les minuteurs en attente sur chaque entrée pour éviter les mises à jour obsolètes.
// Délai approprié : choisissez un délai d’anti-rebond adapté à l’expérience utilisateur (par exemple, 300-500 ms).
// Pour les flux de données, envisagez RxJS dans les cas avancés.


//----------------Angular Conditional Rendering / Rendu conditionnel Angular App25------------------------------

// Le rendu conditionnel affiche ou masque des parties du modèle en fonction de l'état.

// Principes fondamentaux du rendu conditionnel----
// Utilisez @if/ @else if/ @elsepour la logique conditionnelle.
// Utiliser @switchpour sélectionner une vue parmi plusieurs.
// Signaux : Déterminez les conditions de pilotage à partir des signaux et lisez-les dans sig()les modèles.
// Masquer vs supprimer : @if supprime du DOM ; utilisez [hidden]CSS pour masquer sans détruire.
// Fonctionnalités héritées : *ngIfet [ngSwitch]restent prises en charge, mais ne sont pas affichées ici.

// @if (condition) { <p>Shown</p> } @else { <p>Hidden</p> }

// @switch (value) {
//   @case ('x') { <p>X</p> }
//   @default { <p>Other</p> }
// }

// <div [hidden]="!isVisible">Hidden but in DOM</div>

// Remarque : voir Flux de contrôle pour @if/ @switch/ @for, Modèles pour le balisage/l’interpolation, 
// Événements pour la gestion des entrées et Listes pour le rendu des collections.

// Rendu conditionnel de base----
// Afficher le contenu avec @if/ @else.
// Gérez les booléens à partir de signaux ; veillez à la simplicité des expressions de modèle.
// @if (show()) { <p>Now you see me!</p> } @else { <p>Now I'm hidden.</p> }

@Component({
  selector: 'app-root25',
  standalone: true,
  template: `
    <h3>Conditional Rendering</h3>
    <button (click)="show.set(!show())">Toggle</button>
    @if (show()) { <p>Now you see me!</p> } @else { <p>Now I'm hidden.</p> }
  `
})
export class App25 {
  show = signal(true);
}

bootstrapApplication(App25);

// Exemple expliqué
// @if/ @else : Affiche le paragraphe approprié en fonction de la valeur booléenne du signal show.
// show.set(!show()) : Bascule la valeur du signal lors du clic sur le bouton.
// @if (show()) : Lit le showsignal ; affiche le premier bloc si vrai, sinon le @elsebloc.
// Bascule : Ce bouton permet show.set(!show())d'inverser la valeur du signal.
// Signaux dans les modèles : Lisez les signaux en les appelant (par exemple, show()).

// Remarques :
// Privilégiez les expressions légères : évitez d’appeler des méthodes dans les modèles ; mettez à jour les signaux dans les gestionnaires/services.
// Héritage : *ngIf avec then/elsedes services de soutien.
// Soyez explicite : utilisez des conditions claires (par exemple, isVisible) plutôt que des vérifications complexes de vérité/faux.


//----------------Angular Conditional Rendering / @switch App26------------------------------

// Activez une seule valeur avec @switchet affichez le cas correspondant.
// Toujours fournir une valeur par défaut explicite pour les valeurs inattendues avec @default.

// @switch (status) {
//   @case ('loading') { <p>Loading...</p> }
//   @case ('success') { <p>Success!</p> }
//   @case ('error') { <p style="color:crimson">Error!</p> }
//   @default { <p>Unknown status</p> }
// }

@Component({
  selector: 'app-root26',
  standalone: true,
  template: `
    <h3>Conditional Rendering with SWITCH</h3>
    <label>
      Status:
      <select (change)="status.set($any($event.target).value)">
        <option value="loading">loading</option>
        <option value="success">success</option>
        <option value="error">error</option>
      </select>
    </label>

    @switch (status()) {
      @case ('loading') { <p>Loading...</p> }
      @case ('success') { <p>Success!</p> }
      @case ('error') { <p style="color:crimson">Error!</p> }
      @default { <p>Unknown status</p> }
    }
  `
})
export class App26 {
  status = signal<'loading' | 'success' | 'error' | string>('loading');
}

bootstrapApplication(App26);

// Exemple expliqué
// @switch (status()) : Choisit un cas à afficher en fonction de la statusvaleur actuelle du signal.
// @case / @default : Affiche la correspondance @case; utilise la valeur par défaut @defaultlorsqu'aucune correspondance n'est trouvée.
// Gestionnaire de modifications : Les selectensembles statusvia status.set($any($event.target).value).

// Remarques :
// Les valeurs par défaut sont importantes : prévoyez toujours une @defaultgestion des valeurs inattendues.
// Valeurs stables : privilégiez les types primitifs simples (par exemple, les chaînes de caractères) plutôt que les objets pour une correspondance prévisible.



//----------------Plusieurs états avec @if App27------------------------------

// Utilisez @if/ @else if/ @elsepour des flux multi-états lisibles.
// Piloter les transitions d'état du composant (par exemple, les minuteurs, les drapeaux) via des signaux.

// @if (!loading() && !error()) {
//   <p>Content loaded successfully.</p>
// } @else if (loading()) {
//   <p>Loading...</p>
// } @else {
//   <p style="color:crimson">Something went wrong.</p>
// }

@Component({
  selector: 'app-root27',
  standalone: true,
  styles: [`
    .toolbar { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; }
  `],
  template: `
    <h3>Multi-state with IF</h3>

    <div class="toolbar">
      <button (click)="startLoading()">Start Loading</button>
      <button (click)="showError()">Set Error</button>
      <button (click)="reset()">Reset</button>
      <span style="margin-left:8px;color:#666">loading={{ loading() }} error={{ error() }}</span>
    </div>

    @if (!loading() && !error()) {
      <p>Content loaded successfully.</p>
    } @else if (loading()) {
      <p>Loading...</p>
    } @else {
      <p style="color:crimson">Something went wrong.</p>
    }
  `
})
export class App27 {
  loading = signal(false);
  error = signal(false);
  private _timer: any;

  startLoading() {
    this.loading.set(true);
    this.error.set(false);
    clearTimeout(this._timer);
    this._timer = setTimeout(() => {
      this.loading.set(false);
    }, 800);
  }
  showError() {
    this.error.set(true);
    this.loading.set(false);
  }
  reset() {
    this.loading.set(false);
    this.error.set(false);
  }
}

bootstrapApplication(App27);

// Exemple expliqué
// @if à branches multiples : Affiche des sections de succès, de chargement ou d'erreur en fonction des signaux loading()et .error()
// startLoading() : Définit la valeur loadingà true, efface l'erreur, puis désactive le chargement après 800 ms (simulant un travail asynchrone).
// showError() / reset() : showError()définit erroret efface loading; reset()efface les deux.

// Remarques :
// Flux lisibles : privilégiez @else ifles chaînes pour les interfaces utilisateur à états multiples ; n’utilisez les modèles nommés que lorsque vous devez référencer des blocs de manière dynamique.
// Évitez le scintillement : pilotez l’état depuis le composant ; effacez les minuteurs et les tâches asynchrones pour éviter le scintillement de l’interface utilisateur lors des transitions.


//----------------Listes Angular App28------------------------------

// Les listes affichent des collections d'éléments dans le modèle.

// Éléments essentiels du rendu de listes
// Boucle : À utiliser @foravec trackpour une identité stable et @empty pour les états vides.
// Signaux : Stockez l'état de la liste dans un signal (par exemple, items = signal([...])) et mettez-le à jour de manière immuable avec set()/ update().
// Identité : Suivi par une clé stable (par exemple, it.id) pour éviter un travail DOM inutile.
// Vues dérivées : Filtrez/triez les copies de vos données pour l’interface utilisateur ; conservez la liste source intacte (à utiliser computed()pour l’état dérivé).

// Remarque : Consultez la section Flux de contrôle @for , Rendu conditionnel et Modèles pour l’interpolation et les notions de base.

// Listes de base
// Utilisez cette fonction @for pour boucler ; exposez l'index avec let i = $index.
// Mise à jour immuable avec des signaux (par exemple, items.update(arr => [...arr, newItem])).

// <ul>
//   @for (item of items(); let i = $index; track item) {
//     <li>{{ i + 1 }}. {{ item }}</li>
//   } @empty {
//     <li>No items</li>
//   }
// </ul>

// Exemple
// Afficher une liste simple @for et exposer l'index :

@Component({
  selector: 'app-root28',
  standalone: true,
  template: `
    <h3>Lists</h3>
    <ul>
      @for (item of items(); let i = $index; track item) {
        <li>{{ i + 1 }}. {{ item }}</li>
      } @empty {
        <li>No items</li>
      }
    </ul>
    <button (click)="add()">Add Item</button>
    <button (click)="clear()">Clear</button>
    <button (click)="reset()">Reset</button>
  `
})
export class App28 {
  items = signal(['Angular', 'React', 'Vue']);
  add() { this.items.update(arr => [...arr, 'Svelte']); }
  clear() { this.items.set([]); }
  reset() { this.items.set(['Angular', 'React', 'Vue']); }
}

bootstrapApplication(App28);

// Exemple expliqué
// @for (item of items(); let i = $index; track item): Parcourt le signal items ; 
// expose l'index à base zéro comme i; utilise la primitive item elle-même comme identité.
// Boutons : add()ajoute de manière immuable, clear() définit une liste vide, reset() rétablit les valeurs par défaut.
// @empty: Affiche l'élément de liste de repli lorsqu'il n'y a aucun élément.

//Remarques :
// Aucune importation nécessaire : @for cette fonctionnalité est intégrée à la syntaxe des modèles d’Angular ; aucune importation de module n’est requise.
// Ne modifiez pas sur place : avec les signaux, préférez set()/ update()pour assigner un nouveau tableau et déclencher des mises à jour. -->



//----------------Listes avec suivi (@for)  ------------------------------

// Lors des modifications de la liste, Angular réconcilie les lignes DOM avec les éléments de données.
// track fournit une identité stable (par exemple, un id) pour minimiser les modifications du DOM et préserver le focus/les entrées.
// Équivalence avec les versions précédentes : *ngFor Utilisez trackBy pour obtenir le même effet.

// @for (it of items(); track it.id) { <li>{{ it.name }}</li> } @empty { <li>No items</li> }

//Exemple

type Itam = { id: number; name: string };

@Component({
  selector: 'app-root29',
  standalone: true,
  template: `
    <h3>Lists with track</h3>
    <ul>
      @for (it of items(); let i = $index; track it.id) {
        <li>{{ i + 1 }}. {{ it.name }} (id: {{ it.id }})</li>
      }
    </ul>
    <button (click)="renameFirst()">Rename first</button>
    <button (click)="shuffle()">Shuffle</button>
    <button (click)="add()">Add item</button>
  `
})
export class App29 {
  items = signal([
    { id: 1, name: 'Angular' },
    { id: 2, name: 'React' },
    { id: 3, name: 'Vue' }
  ]);
  nextId = 4;

  renameFirst() {
    this.items.update(arr => arr.map((it, i) => i === 0 ? { ...it, name: it.name + ' *' } : it));
  }

  shuffle() {
    this.items.update(arr => {
      const copy = [...arr];
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    });
  }

  add() {
    this.items.update(arr => [...arr, { id: this.nextId++, name: 'New ' + Date.now() }]);
  }
}

bootstrapApplication(App29);

// Exemple expliqué
// track it.id: Fournit une identité stable permettant à Angular de réutiliser les lignes DOM lorsque les éléments sont réorganisés ou mis à jour, préservant ainsi le focus et l'état local.
// renameFirst(): Met à jour de manière immuable le nom du premier élément (nouvelle référence d'objet) pour déclencher la détection des changements.
// shuffle(): Randomise l'ordre pour démontrer la réutilisation du DOM avec track.
// add(): Ajoute un nouvel élément avec un identifiant unique id.

// Remarques :
// Évitez l'index d'identité : n'utilisez pas l'index du tableau comme identité si l'ordre peut changer ; utilisez un index stable id.
// Assurez-vous de l'unicité : les valeurs dupliquées identraînent une désynchronisation du DOM/de l'interface utilisateur. Utilisez des clés uniques.
// Équivalence avec *ngFor : avec *ngFor, utilisez trackBypour obtenir le même comportement.



//----------------Listes avec vues dérivées (filtrage/tris) App30------------------------------

// Pour les listes filtrées/trieuses, conservez la liste source intacte.
// Utilisez computed() pour dériver des vues filtrées/trieuses à partir de la source.
// Mettez à jour la source de manière immuable pour déclencher des mises à jour.
// Calculer une dérivée viewbasée computed()sur des signaux.
// Filtrez et triez les copies de vos données ; conservez la liste source intacte pour faciliter les réinitialisations.

// import { signal, computed } from '@angular/core';

// items = signal([{ name: 'Angular', price: 0 }, { name: 'React', price: 0 }]);
// query = signal('');
// sortKey = signal<'name' | 'price'>('name');
// sortDir = signal<1 | -1>(1);

// view = computed(() => {
//   const q = query().toLowerCase();
//   const dir = sortDir();
//   const key = sortKey();
//   return items()
//     .filter(it => it.name.toLowerCase().includes(q))
//     .sort((a, b) => {
//       const av: any = (a as any)[key];
//       const bv: any = (b as any)[key];
//       return av < bv ? -1 * dir : av > bv ? 1 * dir : 0;
//     });
// });

// @for (p of view(); track p.name) {
//   <tr>
//     <td>{{ p.name }}</td>
//     <td>{{ p.price | currency:'USD' }}</td>
//   </tr>
// }

// Exemple
// Filtrer et trier les listes à l'aide decomputed() :

type Product = { name: string; price: number };

@Component({
  selector: 'app-root30',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h3>Filter & Sort</h3>
    <div style="display:flex;gap:8px;margin-bottom:8px;">
      <label>Search: <input #q (input)="query.set(q.value)" placeholder="Type to filter..." /></label>
      <button (click)="setSort('name')">Sort by Name</button>
      <button (click)="setSort('price')">Sort by Price</button>
      <button (click)="toggleDir()">{{ sortDir() === 1 ? 'Asc' : 'Desc' }}</button>
    </div>

    <table style="width:100%;border-collapse:collapse;">
      <thead>
        <tr><th style="border:1px solid #ddd;padding:8px;background:#f7f7f7;">Name</th><th style="border:1px solid #ddd;padding:8px;background:#f7f7f7;width:140px;">Price</th></tr>
      </thead>
      <tbody>
        @for (p of view(); track p.name) {
          <tr>
            <td style="border:1px solid #ddd;padding:8px;">{{ p.name }}</td>
            <td style="border:1px solid #ddd;padding:8px;">{{ p.price | currency:'USD' }}</td>
          </tr>
        }
      </tbody>
    </table>
  `
})
export class App30 {
  items = signal<Product[]>([
    { name: 'Angular', price: 0 },
    { name: 'React', price: 0 },
    { name: 'Vue', price: 0 },
    { name: 'Svelte', price: 0 },
    { name: 'Solid', price: 0 },
    { name: 'Lit', price: 0 }
  ]);
  query = signal('');
  sortKey = signal<'name' | 'price'>('name');
  sortDir = signal<1 | -1>(1); // 1 asc, -1 desc

  view = computed(() => {
    const q = this.query().toLowerCase();
    const dir = this.sortDir();
    const key = this.sortKey();
    return this.items()
      .filter(it => it.name.toLowerCase().includes(q))
      .sort((a, b) => {
        const av: any = (a as any)[key];
        const bv: any = (b as any)[key];
        return av < bv ? -1 * dir : av > bv ? 1 * dir : 0;
      });
  });

  setSort(key: 'name' | 'price') {
    if (this.sortKey() === key) {
      this.toggleDir();
    } else {
      this.sortKey.set(key);
    }
  }

  toggleDir() {
    this.sortDir.set(this.sortDir() === 1 ? -1 : 1);
  }
}

bootstrapApplication(App30);

// Exemple expliqué
// computed()vue : Dérive un tableau filtré/trié à partir de signaux sans modifier la liste source.
// query/sortKey/sortDirContrôlez la vue dérivée en mettant à jour ces signaux depuis l'interface utilisateur.
// @for (p of view(); track p.name): Affiche les lignes dérivées ; utilise une clé stable ( p.name) pour l'identité.

// Remarque : Évitez les opérations lourdes dans les modèles ; précalculez computed()et bouclez @forpour optimiser la vitesse des modèles.


//----------------Angular Forms/ Formulaire Angular App31-----------------------------

// Les formulaires permettent aux utilisateurs de saisir et de modifier des données dans votre application.

// Formulaires essentiels----
// Deux approches : pilotée par modèle (HTML d'abord avec [(ngModel)]) et réactive (code d'abord avec FormGroup/ FormControl).
// Quand l'utiliser : Modèles prédéfinis pour les formulaires simples ; Modèle réactif pour la validation complexe, les champs dynamiques et la testabilité.
// Concepts clés : Un FormControlcontrôle suit la valeur/l'état d'une seule entrée ; un FormGroupgroupe de contrôles par nom.
// Importations : FormsModule(pilotées par modèle) et ReactiveFormsModule(réactives).

// Remarques :
// Voir aussi : Liaison de données pour [(ngModel)]la liaison de propriétés, Événements pour la gestion des entrées et Modèles pour l’interpolation.
// Importer FormsModule(piloté par modèle) et ReactiveFormsModule(réactif).

// Formulaires pilotés par modèle----
// Démarrage rapide et interface similaire à du HTML classique.
// Liez-vous avec des attributs [(ngModel)]uniques name.
// Accéder à l'état global via exporté ngForm(par exemple, valid, touched).
// Importer FormsModuledans des composants autonomes.


// <form #f="ngForm" (ngSubmit)="onSubmit()">
//   <input name="name" [(ngModel)]="name" required minlength="3" #c="ngModel">
//   <div *ngIf="c.invalid && (c.dirty || c.touched)">Invalid</div>
//   <button [disabled]="f.invalid">Submit</button>
// </form>

// Exemple

@Component({
  selector: 'app-root31',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <h3>Forms</h3>
    <form #f="ngForm" (ngSubmit)="onSubmit()">
      <label>
        Name:
        <input name="name" [(ngModel)]="name" placeholder="Enter your name">
      </label>
      <button type="submit">Submit</button>
    </form>
    <p>Value: {{ name }}</p>
    <p *ngIf="submitted">Submitted!</p>
  `
})
export class App31 {
  name = '';
  submitted = false;
  onSubmit() { this.submitted = true; }
}

bootstrapApplication(App31);

// Exemple expliqué
// [(ngModel)]="name" : Lie de manière bidirectionnelle l'entrée au namechamp.
// #f="ngForm" : Exporte l'état du formulaire (par exemple, f.valid, f.invalid).
// (ngSubmit)="onSubmit()" : Gère la soumission à l'aide de la méthode du composant.
// Affichage : {{ name }}indique la valeur actuelle ; un drapeau indique l’état soumis.

// Remarques :
// Nom unique requis : chaque contrôle a besoin d’un nom unique name pour s’enregistrer auprès de ngForm.
// Importations de modules : Les formulaires pilotés par modèle nécessitent FormsModule(pour les composants autonomes, ajoutez-le à imports).


//----------------Angular Forms/ Éléments de formulaire HTML dans Angular App32-----------------------------

// Texte/Courriel/Numéro : Associer avec [(ngModel)]ou formControlName.
// Zone de texte : Fonctionne comme un champ de saisie de texte.
// Case à cocher : Valeur booléenne via [(ngModel)]ou formControlName.
// Groupe radio : Partager le même name; groupe de liaison avec [(ngModel)]ou formControlName. Utiliser [value].
// Sélectionner : Lier la valeur sélectionnée ; à utiliser [ngValue]lorsque les options sont des objets.
// Entrée de fichiers : Lire les fichiers avec (change)le gestionnaire ; ne pas lier les objets fichiers de manière bidirectionnelle.

// <input name="email" type="email" [(ngModel)]="model.email">
// <textarea name="bio" [(ngModel)]="model.bio"></textarea>
// <label><input type="checkbox" name="agree" [(ngModel)]="model.agree"> Agree</label>
// <label><input type="radio" name="color" [value]="'red'" [(ngModel)]="model.color"> Red</label>
// <label><input type="radio" name="color" [value]="'blue'" [(ngModel)]="model.color"> Blue</label>
// <select name="pet" [(ngModel)]="model.pet">
//   <option [ngValue]="{ id: 1, name: 'Cat' }">Cat</option>
//   <option [ngValue]="{ id: 2, name: 'Dog' }">Dog</option>
// </select>
// <input type="file" (change)="onFiles($event)">

// Conseil : Pour les options d’objet dans <select>, utilisez [ngValue]plutôt que value.

// Radio avec des valeurs non-chaînes----
// Utilisez cette fonction [ngValue]pour associer des valeurs non textuelles (nombres ou objets) à des boutons radio.

// <label><input type="radio" name="size" [ngValue]="1" [(ngModel)]="model.size"> Small</label>
// <label><input type="radio" name="size" [ngValue]="2" [(ngModel)]="model.size"> Medium</label>

// Sélectionner plusieurs----
// Ajouter multipleet lier à un tableau ; à utiliser [ngValue]pour les valeurs autres que des chaînes de caractères.

// <select name="tags" [(ngModel)]="model.tags" multiple>
//   <option [ngValue]="'news'">News</option>
//   <option [ngValue]="'tech'">Tech</option>
//   <option [ngValue]="'sports'">Sports</option>
// </select>

// Entrées numériques : coercition ----
// Les modèles lient les valeurs sous forme de chaînes de caractères ; convertissez-les dans le code si vous avez besoin de nombres.

// <input type="number" name="age" [ngModel]="age" (ngModelChange)="age = $any($event)">

// Entrée de fichier (multiple)----
// Lire les fichiers avec un (change)gestionnaire ; ne pas effectuer de liaison bidirectionnelle des fichiers.

// <input type="file" multiple (change)="onFiles($event)">

// compareWith pour sélectionner des objets----
// À utiliser [compareWith]lorsque les options sont des objets susceptibles d'être recréés lors de différents rendus.

// <select name="pet" [(ngModel)]="model.pet" [compareWith]="byId">
//   <option [ngValue]="{ id: 1, name: 'Cat' }">Cat</option>
//   <option [ngValue]="{ id: 2, name: 'Dog' }">Dog</option>
// </select>

// Composant----
// byId = (a: any, b: any) => a?.id === b?.id;

// Validation----
// Ajoutez des règles comme required, minlength, et email.
// Afficher les erreurs en cas d'invalidité et si le contrôle est dirtyou touched, ou après la soumission.
// Désactiver l'envoi lorsque le formulaire est invalide.

// <input name="email" [(ngModel)]="email" email required #e="ngModel">
// <div *ngIf="e.invalid && (e.dirty || e.touched)">
//   <small *ngIf="e.errors && e.errors['required']">Required</small>
//   <small *ngIf="e.errors && e.errors['email']">Invalid email</small>
// </div>

// Exemple

@Component({
  selector: 'app-root32',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <h3>Forms Validation</h3>
    <form #f="ngForm" (ngSubmit)="onSubmit()" novalidate>
      <label>
        Name:
        <input name="name" [(ngModel)]="model.name" required minlength="3" #name="ngModel">
      </label>
      <div *ngIf="name.invalid && (name.dirty || name.touched || submitted)" style="color:crimson">
        <small *ngIf="name.errors && name.errors['required']">Name is required.</small>
        <small *ngIf="name.errors && name.errors['minlength']">Name must be at least 3 characters.</small>
      </div>

      <label>
        Email:
        <input name="email" [(ngModel)]="model.email" email required #email="ngModel">
      </label>
      <div *ngIf="email.invalid && (email.dirty || email.touched || submitted)" style="color:crimson">
        <small *ngIf="email.errors && email.errors['required']">Email is required.</small>
        <small *ngIf="email.errors && email.errors['email']">Email must be valid.</small>
      </div>

      <button type="submit" [disabled]="f.invalid">Submit</button>
    </form>

    <p *ngIf="submitted">Submitted: {{ model | json }}</p>
  `
})
export class App32 {
  model = { name: '', email: '' };
  submitted = false;
  onSubmit() { this.submitted = true; }
}

bootstrapApplication(App32);

// Exemple expliqué
// #name="ngModel" : Exporte l'état de contrôle pour l' name entrée.
// Erreurs : name.errors['required']et name.errors['minlength']messages spécifiques au lecteur.
// Quand afficher : Les messages apparaissent lorsque le contrôle est invalide et dirty || touched || submitted.
// Désactiver l'envoi : Ce bouton permet f.invalidd'empêcher les soumissions invalides.

// Remarques :
// Quand afficher les erreurs : masquer les messages d’erreur dirty || touched || submittedpour éviter qu’ils ne s’affichent trop tôt.
// Désactiver la soumission correctement : Lier à f.invalid(modèle) ou form.invalid(réactif).


//----------------Angular Forms/Reactive Forms / Formulaires réactifs App33-----------------------------

// Construisez un arbre de FormGroup/ FormControldans le code.
// Liez le modèle avec [formGroup]et formControlName.
// Idéal pour les validations complexes, les champs conditionnels et les formulaires dynamiques.
// Créez des contrôles avec FormBuilder et Validators.
// Importer ReactiveFormsModule dans des composants autonomes:
// import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';

// form = this.fb.group({
//   name: ['', [Validators.required, Validators.minLength(3)]],
//   email: ['', [Validators.required, Validators.email]],
// });
// <form [formGroup]="form">
//   <input formControlName="name">
//   <input formControlName="email">
// </form>

// Exemple

@Component({
  selector: 'app-root33',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  styles: [`
    form { display: grid; gap: 10px; max-width: 360px; }
    label { display: grid; gap: 6px; }
    small { color: crimson; }
  `],
  template: `
    <h3>Reactive Forms</h3>
    <form [formGroup]="form" (ngSubmit)="onSubmit()">
      <label>
        Name
        <input formControlName="name" placeholder="Your name" />
        <small *ngIf="form.controls.name.invalid && (form.controls.name.dirty || form.controls.name.touched || submitted)">
          <span *ngIf="form.controls.name.errors?.['required']">Name is required.</span>
          <span *ngIf="form.controls.name.errors?.['minlength']">Min 3 characters.</span>
        </small>
      </label>

      <label>
        Email
        <input formControlName="email" placeholder="you@example.com" />
        <small *ngIf="form.controls.email.invalid && (form.controls.email.dirty || form.controls.email.touched || submitted)">
          <span *ngIf="form.controls.email.errors?.['required']">Email is required.</span>
          <span *ngIf="form.controls.email.errors?.['email']">Email must be valid.</span>
        </small>
      </label>

      <label style="align-items:center; grid-auto-flow: column; justify-content: start;">
        <input type="checkbox" formControlName="newsletter" />
        Subscribe to newsletter
      </label>

      <button type="submit" [disabled]="form.invalid">Submit</button>
    </form>

    <p>Transforme les données au format Json :</p>
    <p>Status: {{ form.status }}</p>
    <p>Value: {{ form.value | json }}</p>
    <p *ngIf="submitted" style="color: seagreen;">Submitted!</p>
  `
})
export class App33 {
  fb = new FormBuilder();
  submitted = false;
  form = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    newsletter: [false],
  });

  onSubmit() {
    this.submitted = true;
  }
}

bootstrapApplication(App33);

// Exemple expliqué
// [formGroup]="form" : Lie l'élément de formulaire à l' FormGroupinstance.
// formControlName : Relie les entrées aux contrôles nommés ( name, email, newsletter).
// Validateurs : Créés avec FormBuilderet Validators; les messages d'erreur lisent les erreurs de contrôle.
// Soumettre : Désactive le bouton lorsque form.invalid; définit un indicateur de soumission lors de la soumission.

// Remarques :
// Ne mélangez pas les paradigmes : évitez-les [(ngModel)]sur les contrôles qui utilisent également formControlName.
// Mise à jour via API : utilisez setValueles patchValueméthodes de validation plutôt que de modifier directement les objets de contrôle.
// Importations de modules : Les formulaires réactifs nécessitent ReactiveFormsModule.


//----------------Angular Router/ Routeur Angular App34-----------------------------

// Le routeur associe les URL aux vues et permet aux utilisateurs de naviguer dans votre application.

// Éléments essentiels du routeur----
// Interface utilisateur pilotée par URL : Le routeur change d’affichage en fonction de l’URL.
// RouterOutlet: Espace réservé où le composant de la route active s'affiche.
// routerLinkNaviguez sans rechargement complet de la page.
// RouterLinkActive: Ajoute des classes aux liens actifs (à utiliser { exact: true }pour la racine).
// Performances et contrôle : Chargement différé des zones de fonctionnalités ; utilisation de gardes pour autoriser/bloquer la navigation.

// import { provideRouter, withHashLocation, RouterOutlet, RouterLink } from '@angular/router';

// const routes = [
//   { path: '', component: Home },
//   { path: 'about', component: About }
// ];

// bootstrapApplication(App, {
//   providers: [provideRouter(routes, withHashLocation())]
// });

// // Template
// // <a routerLink="/about">About</a>
// // <router-outlet></router-outlet>


// Remarques :
// Voir aussi : Composants pour la création de vues, Services pour la logique partagée/les gardes et Modèles pour le balisage et les directives.
// Applications autonomes : importez RouterOutlet/ RouterLinket fournissez des routes avec provideRouter().
// Bacs à sable/exécuteurs : utilisez-les withHashLocation()pour que les liens fonctionnent sans configuration serveur (les URL de hachage ressemblent à /#/path).

// Notions de base sur les routeurs
// Définissez un  tableau routes qui associe les chemins aux composants.
// Fournir des itinéraires avec provideRouter()(à utiliser withHashLocation()pour les environnements de test).
// À utiliser routerLinkpour la navigation et RouterOutletl'affichage.

// const routes = [ { path: '', component: Home }, { path: 'about', component: About } ];
// // template
// // <a routerLink="/about">About</a>
// // <router-outlet></router-outlet>

//Exemple

@Component({
  selector: 'app-root34',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  template: `
    <h3>Router</h3>
    <nav>
      <a routerLink="/">Home</a> |
      <a routerLink="/about">About</a>
    </nav>
    <router-outlet></router-outlet>
  `
})
export class App34 {}

@Component({
  selector: 'home-view',
  standalone: true,
  template: `<p>Home works!</p>`
})
export class Home {}

@Component({
  selector: 'about-view',
  standalone: true,
  template: `<p>About works!</p>`
})
export class About {}

const routes = [
  { path: '', component: Home },
  { path: 'about', component: About }
];

bootstrapApplication(App34, {
  providers: [provideRouter(routes, withHashLocation())]
});

// Exemple expliqué
// provideRouter(routes): Enregistre les itinéraires pour l'application.
// RouterOutlet: Espace réservé où le composant de la route active s'affiche.
// routerLinkPermet de naviguer sans recharger la page.
// withHashLocation()Utilise des URL hachées pour que les liens fonctionnent dans les environnements sandbox sans réécriture côté serveur.
// Remarques :

// Utilisez routerLink, et non href : href cela recharge la page.
// À utiliser routerLinkpour la navigation SPA.
// Importations autonomes : Importez RouterOutlet/ RouterLinket fournissez des routes avec provideRouter().


//----------------Angular Router/ Paramètres du routeur App35-----------------------------

// Capturez les variables dans les chemins avec :id(par exemple, /product/42).
// Lisez-les via ActivatedRoute( snapshotou paramMapobservable).

// { path: 'product/:id', component: Product }
// // class Product {
// //  id = '';
// //  route = inject(ActivatedRoute);
// //  ngOnInit() { this.id = this.route.snapshot.paramMap.get('id') ?? ''; }
// // }

// Exemple

@Component({
  selector: 'home-cmp',
  standalone: true,
  template: `<p>Home works!</p>`
})
export class Hame {}

@Component({
  selector: 'product-cmp',
  standalone: true,
  template: `<p>Product ID: {{ id }}</p>`
})
export class Praduct implements OnInit {
  id = '';
  private route = inject(ActivatedRoute);
  ngOnInit() {
    this.id = this.route.snapshot.paramMap.get('id') ?? '';
  }
}

@Component({
  selector: 'app-root35',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <h3>Router Params</h3>
    <nav>
      <a routerLink="/">Home</a> |
      <a routerLink="/product/1" routerLinkActive="active">Product 1</a> |
      <a routerLink="/product/2" routerLinkActive="active">Product 2</a>
    </nav>
    <router-outlet></router-outlet>
  `,
  styles: [`nav a { margin-right: 6px; } .active { font-weight: bold; }`]
})
export class App35 {}

const road = [
  { path: '', component: Hame },
  { path: 'praduct/:id', component: Praduct }
];

bootstrapApplication(App35, {
  providers: [provideRouter(road, withHashLocation())]
});

// Exemple expliqué
// product/:id: Déclare un paramètre de chemin nommé id.
// ActivatedRoute: Lit idà partir de snapshot.paramMap.get('id')dans ngOnInit.
// Liens : routerLink="/product/1"et /product/2démonstration de la navigation paramétrée.

// Mise à jour des paramètres au sein du même composant : si vous naviguez vers la même route avec des paramètres différents, abonnez-vous à paramMap(ou params) au lieu d’utiliser un snapshot.



//----------------Angular Router/ Liens actifs -----------------------------

// À utiliser routerLinkActive pour basculer entre les classes lorsqu'un lien correspond.
// Configurer { exact: true }pour les liens racines comme /.
// <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">Home</a>
// <a routerLink="/about" routerLinkActive="active">About</a>

// Exemple

@Component({
  standalone: true,
  template: `<p>Home works!</p>`
})
export class Hume {}

@Component({
  standalone: true,
  template: `<p>About works!</p>`
})
export class Aboout {}

@Component({
  selector: 'app-root36',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  styles: [`
    nav a { margin-right: 8px; text-decoration: none; }
    .active { font-weight: 600; color: seagreen; }
  `],
  template: `
    <h3>Active Links (routerLinkActive)</h3>
    <nav>
      <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">Home</a>
      <a routerLink="/about" routerLinkActive="active">About</a>
    </nav>
    <router-outlet></router-outlet>
  `
})
export class App36 {}

const roady = [
  { path: '', component: Hume },
  { path: 'about', component: About }
];
  
bootstrapApplication(App36, {
  providers: [provideRouter(roady, withHashLocation())]
});

// Exemple expliqué
// routerLinkActive="active": Ajoute la classe active lorsque le lien correspond à l'URL actuelle.
// [routerLinkActiveOptions]="{ exact: true }": Pour la racine ( /), ne marquer actif que sur correspondance exacte.
// RouterOutlet: Affiche le composant correspondant à l'itinéraire actuel.

// Remarques :
// Exactement pour la racine : pour /les liens, configurez-les { exact: true }de sorte que les chemins parents ne les maintiennent pas actifs.
// Appliquer aux conteneurs : Appliquez routerLinkActivecette fonction à un élément parent pour styliser des groupes de liens.
// Plusieurs classes : Vous pouvez ajouter plusieurs classes : routerLinkActive="active bold".


//----------------Angular Router/ Composant à chargement différé App37-----------------------------

// Reportez le chargement du code jusqu'à la navigation avec loadComponentou loadChildren.
// Améliore le temps de chargement initial en divisant les paquets.

// { path: 'about', loadComponent: () => import('./about').then(m => m.About) }

// Exemple

@Component({
  standalone: true,
  template: `<p>Home works!</p>`
})
export class Hime {}

@Component({
  standalone: true,
  template: `<p>About works (lazy)!</p>`
})
export class Abiut {}

@Component({
  selector: 'app-root37',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  styles: [`
    nav a { margin-right: 8px; text-decoration: none; }
  `],
  template: `
    <h3>Lazy-loaded Component (loadComponent)</h3>
    <nav>
      <a routerLink="/">Home</a>
      <a routerLink="/about">About (lazy)</a>
    </nav>
    <router-outlet></router-outlet>
  `
})
export class App37 {}

const roadu = [
  { path: '', component: Hime },
  // Use Promise.resolve to simulate lazy loading without dynamic imports
  { path: 'about', loadComponent: () => Promise.resolve(Abiut) }
];

bootstrapApplication(App37, {
  providers: [provideRouter(roadu, withHashLocation())]
});

// Exemple expliqué
// loadComponent: Diffère le chargement du composant de la route jusqu'à la navigation (ici simulée avec Promise.resolve).
// Itinéraires : Home est impatient ; About est paresseux.
// Navigation : Cliquer sur « À propos (facile) » charge et affiche le composant à la demande.

// Remarques :
// Ordre des routes et caractères génériques : placez les routes génériques en dernier afin qu’elles n’empiètent pas sur les autres routes.
// Actualisation des liens profonds : sans réécriture côté serveur, les actualisations peuvent renvoyer une erreur 404.
// Dans les démos/bacs à sable, utilisez withHashLocation().


//----------------Angular Router/ Route Guard (canActivate) App38-----------------------------

// Les gardes décident si la navigation est autorisée.
// Retour true(autoriser), false/ UrlTree(bloquer/redirection), ou équivalents asynchrones.

// export const authGuard = () => isLoggedIn ? true : inject(Router).createUrlTree(['/']);
// { path: 'protected', component: Protected, canActivate: [authGuard] }

// Exemple

let loggedIn = false;

export const authGuard = () => {
  if (loggedIn) return true;
  const router = inject(Router);
  return router.createUrlTree(['/']);
};

@Component({
  standalone: true,
  template: `<p>Home (public).</p>
<p>Login to access protected route.</p>`
})
export class Hcme {}

@Component({
  standalone: true,
  template: `<p>Protected works! You are logged in.</p>`
})
export class Protected {}

@Component({
  selector: 'app-root38',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  styles: [`
    nav a { margin-right: 8px; text-decoration: none; }
    .status { margin-left: 8px; font-weight: 600; }
  `],
  template: `
    <h3>Route Guard (canActivate)</h3>
    <div class="toolbar">
      <button (click)="toggle()">{{ loggedIn ? 'Log out' : 'Log in' }}</button>
      <span class="status">Status: {{ loggedIn ? 'Logged in' : 'Logged out' }}</span>
    </div>
    <nav>
      <a routerLink="/">Home</a>
      <a routerLink="/protected">Protected</a>
    </nav>
    <router-outlet></router-outlet>
  `
})
export class App38 {
  get loggedIn() { return loggedIn; }
  toggle() { loggedIn = !loggedIn; }
}

const roctes = [
  { path: '', component: Hcme },
  { path: 'protected', component: Protected, canActivate: [authGuard] }
];

bootstrapApplication(App38, {
  providers: [provideRouter(roctes, withHashLocation())]
});

// Exemple expliqué
// authGuard: Renvoie une valeur truelorsque la connexion est établie ; sinon, renvoie une UrlTreeURL qui redirige vers /.
// inject(Router): Accède au routeur pour créer une redirection UrlTreeà l'intérieur de la fonction de garde.
// canActivateApplique la protection à l' /protecteditinéraire.
// Bascule : Ce bouton permet de basculer l' état de connexion pour tester les deux branches.

// Types de retour de Guard : Retourne boolean, UrlTree, ou un observable/une promesse de ceux-ci.


//----------------Services Angular et injection de dépendances App39-----------------------------

// Les services organisent la logique et l'état réutilisables en dehors des composants.

// Services et éléments essentiels de DI----
// Quoi : Un service contient une logique/un état réutilisable. L’injection de dépendances (DI) fournit des instances là où c’est nécessaire.
// Portée : Fournir un composant rootpour un singleton partagé ou un composant pour des instances isolées.
// Cas d'utilisation : Récupération de données, mise en cache, règles métier, état inter-composants.
// Modèle mental : L’injection de dépendances est comme une prise électrique : vous branchez et Angular vous fournit une instance prête à l’emploi.
// Décorateur : À utiliser @Injectable()sur les classes qui injectent d'autres services.


// import { Injectable } from '@angular/core';

// @Injectable({ providedIn: 'root' })
// export class CounterService { value = 0; inc() { this.value++; } }

// // Inject in a component
// // constructor(public counter: CounterService) {}

// Remarques :
// Voir aussi : Composants pour consommer des services, Routeur pour les gardes utilisant des services et HTTP pour les services qui récupèrent des données.
// À utiliser @Injectable({ providedIn: 'root' })pour les singletons à l'échelle de l'application.
// Fournissez un composant lorsque vous avez besoin d'instances isolées.
// Utilisez-les inject()dans des fonctions telles que les gardes de route pour récupérer les dépendances en dehors des constructeurs.

// Principes de base du service----
// Décorez les classes avec @Injectable()(obligatoire si elles injectent d'autres services).
// Injectez les services dans les constructeurs pour pouvoir les utiliser dans les composants.
// À utiliser providedIn: 'root'pour un singleton partagé.

// @Injectable({ providedIn: 'root' })
// export class DataService {}

// // class App { constructor(private data: DataService) {} }

// Exemple

@Injectable({ providedIn: 'root' })
export class CounterService {
  value = 0;
  inc() { this.value++; }
  dec() { this.value--; }
  reset() { this.value = 0; }
}

@Component({
  selector: 'app-root39',
  standalone: true,
  template: `
    <h3>Services</h3>
    <p>Counter: {{ counter.value }}</p>
    <button (click)="counter.inc()">+</button>
    <button (click)="counter.dec()">-</button>
    <button (click)="counter.reset()">Reset</button>
  `
})
export class App39 {
  constructor(public counter: CounterService) {}
}

bootstrapApplication(App39);

// Exemple expliqué
// @Injectable({ providedIn: 'root' }): Enregistre un service unique disponible dans toute l'application.
// Injecter dans le constructeur : constructor(public counter: CounterService)expose le service au modèle.
// Méthodes : Appelez inc()// pour mettre à jour dec()l' reset()état partagé.

// Remarques :
// Métadonnées requises lors de l'injection : si un service injecte d'autres services, ajoutez-les @Injectable()afin que l'injection de dépendances puisse générer des métadonnées.
// Limitez l'état au minimum : évitez les grands états partagés et modifiables dans les services ; utilisez des méthodes et des valeurs de retour explicites.
// Amorçage autonome : assurez-vous que les fournisseurs sont enregistrés lorsque cela est nécessaire et utilisez-les inject()dans des constructions fonctionnelles (par exemple, des gardes).


//----------------Service partagé entre les composants App40-----------------------------

// providedIn: 'root'partage une instance à travers l'application.
// La mise à jour d'un composant se répercute sur les autres composants utilisant le même service.

// <counter-a></counter-a>
// <counter-b></counter-b>
// <!-- Both use the same service instance -->

// Exemple

@Injectable({ providedIn: 'root' })
export class CountrService {
  value = 0;
  inc() { this.value++; }
  dec() { this.value--; }
}

@Component({
  selector: 'counter-a',
  standalone: true,
  template: `
    <h4>Counter A</h4>
    <p>Value: {{ counter.value }}</p>
    <button (click)="counter.inc()">+1</button>
    <button (click)="counter.dec()">-1</button>
  `
})
export class CounterA {
  constructor(public counter: CountrService) {}
}

@Component({
  selector: 'counter-b',
  standalone: true,
  template: `
    <h4>Counter B</h4>
    <p>Value: {{ counter.value }}</p>
    <button (click)="counter.inc()">+1</button>
    <button (click)="counter.dec()">-1</button>
  `
})
export class CounterB {
  constructor(public counter: CountrService) {}
}

@Component({
  selector: 'app-root40',
  standalone: true,
  imports: [CounterA, CounterB],
  template: `
    <h3>Shared Service Across Components</h3>
    <counter-a></counter-a>
    <counter-b></counter-b>
    <p><em>Both components use the same CounterService instance.</em></p>
  `
})
export class App40 {}

bootstrapApplication(App40);

// Exemple expliqué
// providedIn: 'root'partage une instance à travers l'application.
// État partagé : Cliquer sur +/− dans un composant met à jour la valeur affichée dans l'autre.
// Accès au modèle : Injecté de manière à publicce que le modèle puisse lire counter.valueet appeler des méthodes.

// Remarques :
// Singleton vs local : providedIn: 'root' génère une seule instance partagée ; fournir un composant crée des instances distinctes par sous-arbre.
// Définissez clairement la portée : fournissez un niveau de partage adapté à vos besoins pour éviter les surprises.



//----------------Service fourni par composant (DI hiérarchique) App41-----------------------------

// Fournissez un service dans un composant providers pour créer une instance locale pour son sous-arbre.
// Les sous-arbres frères reçoivent des instances distinctes.

// @Component({ providers: [LocalCounterService] })
// export class Panel {}

// Exemple

@Injectable()
export class LcalCounterService {
  id = Math.floor(Math.random() * 10000);
  value = 0;
  inc() { this.value++; }
}

@Component({
  selector: 'counter-view',
  standalone: true,
  template: `
    <p>Service #{{ svc.id }} value: {{ svc.value }}</p>
    <button (click)="svc.inc()">+1</button>
  `
})
export class CounterView {
  constructor(public svc: LcalCounterService) {}
}

@Component({
  selector: 'panel-a',
  standalone: true,
  imports: [CommonModule, CounterView],
  providers: [LcalCounterService],
  template: `
    <h4>Panel A (own provider)</h4>
    <counter-view></counter-view>
    <counter-view></counter-view>
  `
})
export class PanelA {}

@Component({
  selector: 'panel-b',
  standalone: true,
  imports: [CommonModule, CounterView],
  providers: [LcalCounterService],
  template: `
    <h4>Panel B (own provider)</h4>
    <counter-view></counter-view>
    <counter-view></counter-view>
  `
})
export class PanelB {}

@Component({
  selector: 'app-root41',
  standalone: true,
  imports: [CommonModule, PanelA, PanelB],
  styles: [`
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 16px; }
    h4 { margin: 0 0 8px; }
    button { margin-top: 6px; }
  `],
  template: `
    <h3>Component-Provided Service (Hierarchical DI)</h3>
    <p>Each panel provides its own service instance. Counters inside the same panel share the instance. Different panels do not.</p>
    <div class="grid">
      <panel-a></panel-a>
      <panel-b></panel-b>
    </div>
  `
})
export class App41 {}

bootstrapApplication(App41);


// Exemple expliqué
// providers: [LcalCounterService]: Chaque panneau crée une instance distincte du service.
// Partage au sein du panneau : Les CounterViewinstances à l'intérieur d'un panneau partagent la même instance de service.
// Isolation entre les panneaux : Les panneaux A et B ont des instances de service distinctes.

// Remarques :

// Plusieurs instances attendues : chaque sous-arbre de composants fourni obtient sa propre instance ; les composants frères ne la partagent pas.
// Évitez les dépendances circulaires : deux services s’injectant l’un dans l’autre échoueront ; extrayez la logique commune dans un troisième service ou repensez la conception.

// Conseils de conception de services
// Veillez à ce que les services soient ciblés et faciles à tester :

// Évitez le couplage des composants : n’injectez pas de composants dans les services ; veillez à ce que les services soient indépendants de l’interface utilisateur.
// Exposez des API claires : utilisez des méthodes simples renvoyant des valeurs simples ou des Observables ; gardez l’état interne privé.
// Configuration via des jetons : utilisez des jetons d’injection (une clé de recherche unique, souvent une classe ou un InjectionTokenobjet) pour les valeurs configurables afin de simplifier les tests et la réutilisation.
// Déterminer délibérément la portée : à utiliser providedIn: 'root'pour les singletons à l’échelle de l’application ; à prévoir au niveau d’un composant pour les instances isolées.


//----------------Angular HttpClient App42-----------------------------

// HttpClient permet à votre application de récupérer et d'envoyer des données via HTTP.

// Notions essentielles du HTTP----
// Client : Utilisé HttpClientpour récupérer et envoyer du JSON.
// Observables : Les méthodes HTTP renvoient des Observables. Utilisez `https` subscribe()ou le asyncpipe.
// UX : Afficher les messages de chargement et effacer les messages d'erreur.
// À fournir une seule fois : Inscrivez-vous provideHttpClient()au démarrage.


// import { provideHttpClient, HttpClient } from '@angular/common/http';

// // Bootstrap
// // bootstrapApplication(App, { providers: [provideHttpClient()] });

// // Use in a component
// // http.get<User[]>('/api/users').subscribe({ next: d => users = d });


// Remarques :
// Voir aussi : Services pour encapsuler la logique HTTP, Routeur pour les navigations après les requêtes et Modèles pour le rendu des listes et des états.
// Fournir au client les provideHttpClient()éléments de base.
// Utilisez des interfaces utilisateur non bloquantes avec des états de chargement et d'erreur ; tenez compte de CORS (système de sécurité du navigateur qui contrôle quelles origines peuvent appeler une API) lors de l'appel d'API publiques.
// URL de base et environnement : centralisez l’URL/configuration de base de l’API dans un jeton ou une constante et réutilisez-la dans les services.
// Sécurité : Valider les parties non fiables des URL ; éviter d'interpoler directement les données brutes saisies par l'utilisateur dans les URL des requêtes.


// Requêtes GET----
// Lire les données avec http.get<T>().
// Suivi loadinget errorétat pour l'expérience utilisateur.
// Mettre à jour l'état du composant dans l'abonnement.

// loading = true; error = '';
// http.get<User[]>('/api/users').subscribe({
//   next: d => { users = d; loading = false; },
//   error: () => { error = 'Failed to load'; loading = false; }
// });

// Exemple

@Component({
  selector: 'app-root42',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h3>HttpClient</h3>
    <button (click)="load()">Load Users</button>
    <p *ngIf="loading">Loading...</p>
    <p *ngIf="error" style="color:crimson">{{ error }}</p>
    <ul>
      <li *ngFor="let u of users">{{ u.name }} ({{ u.email }})</li>
    </ul>
  `
})
export class App42 {
  http = inject(HttpClient);
  users: any[] = [];
  loading = false;
  error = '';

  load() {
    this.loading = true;
    this.error = '';
    this.http.get<any[]>('https://jsonplaceholder.typicode.com/users')
      .subscribe({
        next: (data) => { this.users = data; this.loading = false; },
        error: () => { this.error = 'Failed to load users'; this.loading = false; }
      });
  }
}

bootstrapApplication(App42, { providers: [provideHttpClient()] });

// Exemple expliqué
// provideHttpClient(): Enregistre les services HTTP pour l'application.
// http.get<any[]>(): Récupère les données utilisateur au format JSON à partir d'une API publique.
// Gestion de l'état : loadinget errorindiquent le statut de la requête et affichent les messages appropriés dans le modèle.
// inject(HttpClient)Récupère le client dans un composant autonome.
// Indicateurs UX : loading et error pilotent le modèle (spinner/message).

// Remarques :
// Adapté à une utilisation autonome : à utiliser provideHttpClient()plutôt que d’importer HttpClientModule.
// Transversal : Utilisez des intercepteurs (points d’entrée sur chaque requête/réponse) pour l’authentification/la journalisation ; enregistrez-vous une seule fois au niveau approprié.
// UX : Évitez les clics multiples en désactivant le bouton pendant le chargement.
// CORS : Si les appels échouent dans le navigateur mais fonctionnent avec curl, il peut s’agir d’un problème de CORS ; utilisez des API qui autorisent votre origine ou un proxy.
// Saisie et options : Utilisez get<MyType>()et créez des options avec HttpParams/ HttpHeaders.


//----------------Angular HttpClient / Requêtes POST App43-----------------------------

// Créez des données avec http.post<T>().
// Désactivez le bouton lors de l'envoi pour éviter les doublons.
// Afficher le résultat renvoyé ou un message d'erreur.

// loading = true; error = ''; result = null;
// http.post<Post>('/api/posts', { title, body }).subscribe({
//   next: r => { result = r; loading = false; },
//   error: () => { error = 'Failed to create'; loading = false; }
// });

// Exemple

@Component({
  selector: 'app-root43',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h3>HttpClient POST</h3>
    <button (click)="createPost()" [disabled]="loading">Create Post</button>
    <p *ngIf="loading">Sending...</p>
    <p *ngIf="error" style="color:crimson">{{ error }}</p>
    <div *ngIf="result">
      <p>Created Post ID: {{ result.id }}</p>
      <p>Title: {{ result.title }}</p>
    </div>
  `
})
export class App43 {
  http = inject(HttpClient);
  loading = false;
  error = '';
  result: any = null;

  createPost() {
    this.loading = true;
    this.error = '';
    this.result = null;
    this.http.post<any>('https://jsonplaceholder.typicode.com/posts', {
      title: 'foo',
      body: 'bar',
      userId: 1
    }).subscribe({
      next: (res) => { this.result = res; this.loading = false; },
      error: () => { this.error = 'Failed to create post'; this.loading = false; }
    });
  }
}

bootstrapApplication(App43, { providers: [provideHttpClient()] });

// Exemple expliqué
// http.post<any>(): Envoie une requête POST avec des données JSON à une API publique.
// Désactivation du bouton : [disabled]="loading"empêche les envois en double pendant le traitement.
// Gestion de l'état : loadinget errorindiquent le statut de la requête et affichent les messages appropriés dans le modèle.
// Résultat : Affiche les données renvoyées (ID et titre du post créé).

// Remarques :

// Valider les entrées : envoyer la charge utile minimale et validée attendue par le serveur ; afficher clairement les erreurs de champ.
// Idempotence : Évitez les envois en double ; gardez le bouton désactivé pendant l’envoi et après la réussite, le cas échéant.
// Gérer les erreurs : afficher un message d’erreur clair et permettre à l’utilisateur de réessayer ; 
// maintenir la réactivité de l’interface utilisateur grâce à un indicateur de chargement.


//----------------Angular HttpClient / Gestion des erreurs App44-----------------------------

// Afficher systématiquement un message utile et permettre de réessayer.
// Vérifiez statusles codes pour décider de réessayer ou d'échouer rapidement.
// Maintenez la réactivité de l'interface utilisateur grâce à un indicateur de chargement.

// error = ''; loading = true;
// http.get('/api/data').subscribe({
//   next: r => { data = r; loading = false; },
//   error: err => { error = `Request failed (status ${'{'}err?.status ?? 'unknown'{}})`; loading = false; }
// });

// Exemple

// Fake HTTP interceptor so the demo works without external network calls
function mockHttp(req: HttpRequest<any>, next: HttpHandlerFn) {
  if (req.method === 'GET' && req.url.includes('jsonplaceholder.typicode.com/usersx')) {
    return throwError(() => new HttpErrorResponse({ status: 404, statusText: 'Not Found', url: req.url }));
  }
  if (req.method === 'GET' && req.url.includes('jsonplaceholder.typicode.com/users')) {
    const body = [
      { id: 1, name: 'Leanne Graham', email: 'leanne@example.com' },
      { id: 2, name: 'Ervin Howell', email: 'ervin@example.com' }
    ];
    return of(new HttpResponse({ status: 200, body }));
  }
  return next(req);
}

@Component({
  selector: 'app-root44',
  standalone: true,
  imports: [CommonModule],
  styles: [`
    button { margin-right: 8px; }
    .error { color: crimson; }
    .ok { color: seagreen; }
  `],
  template: `
    <h3>HTTP Error Handling</h3>

    <div>
      <button (click)="loadOk()" [disabled]="loading">Load OK</button>
      <button (click)="loadFail()" [disabled]="loading">Load Fail</button>
      <button (click)="retry()" [disabled]="!lastAction || loading">Retry</button>
    </div>

    <p *ngIf="loading">Loading...</p>
    <p *ngIf="error" class="error">{{ error }}</p>
    <p *ngIf="!error && data" class="ok">Loaded {{ isArray(data) ? data.length + ' items' : '1 item' }}</p>

    <ul *ngIf="isArray(data)">
      <li *ngFor="let u of data">{{ u.name }} ({{ u.email }})</li>
    </ul>
  `
})
export class App44 {
  http = inject(HttpClient);
  loading = false;
  error = '';
  data: any[] | null = null;
  lastAction = '';
  isArray(value: unknown): value is any[] { return Array.isArray(value as any); }

  fetch(url: string): void {
    this.loading = true;
    this.error = '';
    this.data = null;
    this.http.get<any[]>(url).subscribe({
      next: (res) => { this.data = res; this.loading = false; },
      error: (err) => {
        const status = err?.status ?? 'unknown';
        this.error = `Request failed (status ${status}). Please try again.`;
        this.loading = false;
      }
    });
  }

  loadOk() {
    this.lastAction = 'ok';
    this.fetch('https://jsonplaceholder.typicode.com/users');
  }

  loadFail() {
    this.lastAction = 'fail';
    this.fetch('https://jsonplaceholder.typicode.com/usersx');
  }

  retry() {
    if (this.lastAction === 'ok') this.loadOk();
    else if (this.lastAction === 'fail') this.loadFail();
  }
}

bootstrapApplication(App44, { providers: [provideHttpClient(withInterceptors([mockHttp]))] });

// Exemple expliqué
// mockHttp: Intercepteur HTTP factice qui simule une réussite et un échec pour les appels API.
// Gestion des erreurs : Affiche un message d'erreur avec le code d'état HTTP en cas d'échec de la requête.
// Bouton Réessayer : Permet de réessayer la dernière action (chargement réussi ou échoué).
// Indicateur de chargement : Affiche "Loading..." pendant le traitement de la requête.

// Message d'erreur : Créez un message utile à partir de err.status; gardez l'interface utilisateur réactive avec loading.
// Nouvelle tentative : Stockez les données lastActionet associez un retry()bouton pour relancer la dernière requête.
// Réussite vs Échec : Des méthodes distinctes permettent de démontrer les processus de réussite et d'échec.

// Remarques :
// Ne dissimulez pas les erreurs : affichez un message utile aux utilisateurs et consignez les détails pour le débogage.
// Stratégie de nouvelle tentative : ne réessayer qu’en cas d’erreurs transitoires (par exemple, 5xx) ; éviter de réessayer en cas d’erreurs client 4xx.
// Commentaires : Afficher un message d’erreur clair et permettre à l’utilisateur de réessayer ; maintenir l’interface utilisateur réactive avec un indicateur de chargement.
// Annulation des requêtes obsolètes : en cas d’entrée rapide, basculez vers le flux le plus récent (par exemple, switchMap) pour éviter les conflits.
// Intercepteurs : centralisez les en-têtes d’authentification, la journalisation et les nouvelles tentatives pour réduire la taille des composants.


//----------------Angular HttpClient / Intercepteurs HTTP App45-----------------------------

// Exécuter une logique transversale sur chaque requête/réponse (par exemple, en-têtes d'authentification, journalisation).
// Inscrivez-vous une seule fois sur Bootstrap avec provideHttpClient(...).

// import { HttpInterceptorFn, provideHttpClient, withInterceptors } from '@angular/common/http';

// export const authInterceptor: HttpInterceptorFn = (req, next) => {
//   const cloned = req.clone({ setHeaders: { Authorization: 'Bearer TOKEN' } });
//   return next(cloned);
// };

// bootstrapApplication(App, {
//   providers: [provideHttpClient(withInterceptors([authInterceptor]))]
// });

// Exemple


const logInterceptor = (req: HttpRequest<any>, next: HttpHandlerFn) => {
  console.log('Request', req.method, req.url);
  return next(req);
};

// Mock interceptor so the demo runs without external network
const mockInterceptor = (req: HttpRequest<any>, next: HttpHandlerFn) => {
  if (req.method === 'GET' && req.url.includes('jsonplaceholder.typicode.com/todos/1')) {
    const body = { id: 1, title: 'Mocked todo', completed: false };
    return of(new HttpResponse({ status: 200, body }));
  }
  return next(req);
};

@Component({
  selector: 'app-root45',
  standalone: true,
  imports: [JsonPipe],
  template: `
    <h3>HTTP Interceptor</h3>
    <button (click)="load()">Load</button>
    <pre>{{ data | json }}</pre>
  `
})
class App45 {
  #http = inject(HttpClient);
  data: any;
  load() {
    this.#http.get('https://jsonplaceholder.typicode.com/todos/1').subscribe(r => this.data = r);
  }
}

bootstrapApplication(App45, { providers: [provideHttpClient(withInterceptors([mockInterceptor, logInterceptor]))] });

// Exemple expliqué
// logInterceptor: Intercepteur HTTP qui journalise chaque requête sortante.
// mockInterceptor: Intercepteur factice qui simule une réponse pour une URL spécifique.
// provideHttpClient(withInterceptors(...)): Enregistre les intercepteurs pour l'application.
// http.get(): Effectue une requête GET qui passe par les intercepteurs enregistrés.
// withInterceptors([...]): Enregistre les fonctions d'interception pour toutes les requêtes.
// Intercepteur : Une fonction (req, next)qui peut req.clone(...)modifier la requête, puis appelle next(req).
// provideHttpClient(): Active HttpClient et compose les intercepteurs au démarrage.


//----------------Angular Pipes / tuyaux App46-----------------------------

// Les pipes formatent les valeurs dans les modèles |(par exemple, date, devise, pourcentage).

// Les éléments essentiels des pipes / tuyaux----
// Quoi : Les pipes permettent de formater les valeurs dans les modèles |(par exemple, date, devise, pourcentage).
// Asynchrone : Le async pipe s'abonne aux Observables et affiche la dernière valeur, se désabonnant automatiquement.
// Affichage uniquement : les pipes modifient l’affichage d’une valeur, et non les données sous-jacentes.
// Fonctionnement pur par défaut : les pipes purs s’exécutent lorsque les références d’entrée changent ; 
// évitent la modification sur place des tableaux/objets.

// {{ title | uppercase }}
// {{ price | currency:'USD' }}
// {{ today | date:'short' }}


// Remarques :
// Voir aussi : Modèles pour l’affichage des valeurs, Liaison de données pour l’interpolation et les entrées, et HTTP pour les flux de données avec async.
// Importer CommonModuleles tuyaux intégrés dans les composants autonomes.
// Pour les tuyaux personnalisés, utilisez @Pipe({ standalone: true })et ajoutez le tuyau au composant imports.

// Tuyaux de base----
// Formatez les chaînes de caractères, les nombres, les dates et bien plus encore grâce aux pipes intégrés.
// Beaucoup acceptent des options (par exemple, currency:'USD', date:'short').
// Conservez la logique métier dans les composants/services ; les pipes servent à la présentation.

// {{ title | uppercase }}
// {{ price | currency:'USD' }}
// {{ today | date:'mediumDate' }}
// {{ percent | percent:'1.0-2' }}

//Exemple


@Component({
  selector: 'app-root46',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h3>Pipes</h3>
    <p>{{ title | uppercase }}</p>
    <p>{{ price | currency:'USD' }}</p>
    <p>{{ today | date:'mediumDate' }}</p>
    <p>{{ percent | percent:'1.0-2' }}</p>
  `
})
export class App46 {
  title = 'Angular';
  price = 1234.5;
  today = new Date();
  percent = 0.3495;
}

bootstrapApplication(App46);

// Exemple expliqué
// Pipes intégrés : Utilise les pipes uppercase, currency, date et percent pour formater les valeurs dans le modèle.
// Options de pipe : Fournit des options spécifiques aux pipes (par exemple, 'USD' pour currency et 'mediumDate' pour date).
// Données d'exemple : Définit des propriétés dans le composant pour démontrer le formatage.
// uppercase/ currency/ date/ percent: Format de chaînes de caractères, de nombres et de dates intégré.
// Options : De nombreux tuyaux acceptent des paramètres (par exemple, currency:'USD', date:'mediumDate', percent:'1.0-2').
// Fonctionnement pur par défaut : les pipes purs recalculent lorsque la référence d’entrée change ; évitent les mutations sur place.
// Remarques :

// Performances : Évitez les calculs lourds dans les pipelines ; utilisez le précalcul dans les composants/services.
// Fonctions pures et mutations : les fonctions pures s’exécutent lorsque la référence d’entrée change. Si vous modifiez des tableaux ou des objets directement, 
// la fonction ne s’exécutera pas à nouveau ; une nouvelle référence sera créée.


//----------------Angular Pipes / Pipe asynchrone App47-----------------------------

// Afficher la dernière valeur d'un Observable.
// L'abonnement se désinscrit automatiquement lorsque la vue est détruite.
// Utilisez-le value$ | async as valuepour vous abonner une seule fois et le réutiliser.

// <ng-container *ngIf="users$ | async as users; else loading">
//   <li *ngFor="let u of users">{{ u.name }}</li>
// </ng-container>
// <ng-template #loading>Loading...</ng-template>

// Exemple

@Component({
  selector: 'app-root47',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h3>Async Pipe</h3>
    <p>Time: {{ time$ | async | date:'mediumTime' }}</p>

    <h4>Users (delayed)</h4>
    <p *ngIf="!(users$ | async); else list">Loading...</p>
    <ng-template #list>
      <ul>
        <li *ngFor="let u of (users$ | async)">{{ u.name }}</li>
      </ul>
    </ng-template>
  `
})
export class App47 {
  time$ = interval(1000).pipe(map(() => new Date()));
  users$ = of([{ name: 'Alice' }, { name: 'Bob' }, { name: 'Carol' }]).pipe(delay(1200));
}

bootstrapApplication(App47);

// Exemple expliqué
// time$: Observable qui émet l'heure actuelle chaque seconde.
// users$: Observable qui émet une liste d'utilisateurs après un délai de 1,2 seconde.
// async pipe : Utilisé pour s'abonner aux Observables dans le modèle et afficher les valeurs.
// Indicateur de chargement : Affiche "Loading..." jusqu'à ce que les données des utilisateurs soient disponibles.

// Remarques :

// Abonnement unique : évitez d’utiliser | async plusieurs fois le même Observable dans la même zone de modèle ; utilisez- | async as valuele une seule fois et réutilisez-le value.
// Espaces réservés au chargement : à combiner avec *ngIfun elsemodèle pour un état de chargement convivial.
// Listes : lors de l’itération sur des tableaux en flux continu, ajoutez trackBy-les *ngForpour une identité stable et de meilleures performances


//----------------Angular Pipes / Custom Pipe App47-----------------------------

// Créez des formateurs petits et réutilisables avec @Pipe.
// Marquer comme standaloneet importer dans les composants.
// Par défaut, les tuyaux sont purs ; évitez les tuyaux impurs sauf nécessité.

// import { Pipe, PipeTransform } from '@angular/core';

// @Pipe({ name: 'titlecase2', standalone: true })
// export class TitleCase2Pipe implements PipeTransform {
//   transform(v: string): string { /* ...format... */ return v; }
// }

// {{ title | titlecase2 }}

// Exemple

@Pipe({ name: 'titlecase2', standalone: true })
export class TitleCase2Pipe {
  transform(value:any) {
    if (!value) return '';
    return String(value)
      .split(/\s+/)
      .map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
      .join(' ');
  }
}

@Component({
  selector: 'app-root48',
  standalone: true,
  imports: [CommonModule, FormsModule, TitleCase2Pipe],
  template: `
    <h3>Custom Pipe</h3>
    <label>
      Text: <input [(ngModel)]="text" placeholder="type here" />
    </label>
    <p>Original: {{ text }}</p>
    <p>TitleCase2: {{ text | titlecase2 }}</p>
  `
})
export class App48 {
  text = 'hello angular pipes';
}

bootstrapApplication(App48);

// Exemple expliqué
// @Pipe({ standalone: true }): Déclare un tuyau réutilisable et importable.
// transform(value: string): Implémente la logique de formatage et renvoie une chaîne de caractères.
// Utilisation : Dans le modèle, appliquez avec {{ text | titlecase2 }}.

// Remarques :
// Les canaux impurs : ils s’exécutent à chaque détection de changement et peuvent nuire aux performances. Utilisez des canaux purs ; ne les marquez comme impurs qu’en cas de stricte nécessité.
// Aucun effet secondaire : les pipelines doivent rester déterministes et exempts d'effets secondaires (pas de journalisation, pas d'appels de service).
// Gestion des valeurs nulles : Traitez les entrées null/ undefinedavec élégance afin d'éviter les erreurs de modèle.


//----------------Angular Lifecycle Hooks App49-----------------------------

// Les hooks de cycle de vie sont des méthodes qu'Angular appelle à des moments clés (création, modifications d'entrée, initialisation de la vue, destruction) afin que vous puissiez configurer, réagir aux changements, accéder aux références de modèle et nettoyer.

// Éléments essentiels du cycle de vie----
// Quoi : Les hooks de cycle de vie sont des méthodes qu'Angular appelle à des moments clés (initialisation, modifications d'entrée, initialisation de la vue, destruction).
// Configuration : À utiliser ngOnInitune fois les entrées définies.
// React : Gérer les changements d'entrée dans ngOnChanges.
// DOM prêt : À utiliser ngAfterViewInitpour accéder @ViewChildaux références.
// Nettoyage : Libérez les minuteurs/abonnements/écouteurs dans ngOnDestroy.

// import { OnInit, OnDestroy, AfterViewInit, ViewChild, ElementRef } from '@angular/core';

// export class Demo implements OnInit, AfterViewInit, OnDestroy {
//   @ViewChild('box') box!: ElementRef<HTMLInputElement>;
//   intervalId: any;
//   ngOnInit() { /* setup after inputs */ }
//   ngAfterViewInit() { this.box.nativeElement.focus(); }
//   ngOnDestroy() { clearInterval(this.intervalId); }
// }
// // Template: <input #box>

// Exemple expliqué
// ngOnInitExécutez une configuration qui nécessite des entrées déjà liées.
// @ViewChild+ ngAfterViewInit: Accéder à l'entrée et la sélectionner uniquement après l'initialisation de la vue.
// ngOnDestroy: Nettoyer les minuteurs/écouteurs pour éviter les fuites.

// Remarques :
// Voir aussi : Composants pour la création de vues, Modèles pour le balisage et les références, et Directives pour le rendu structurel comme *ngIfdans les exemples.
// Évitez d'accéder au DOM dans les constructeurs.

// Crochets de cycle de vie----
// Basculer le cycle de vie : Afficher un composant (par exemple, avec *ngIf) exécute ngOnInit; le masquer exécute ngOnDestroy.
// Effectuer/annuler des opérations : Démarrer les minuteurs/abonnements à l'initialisation, effacer/se désabonner à la destruction.

// export class Child implements OnInit, OnDestroy {
//   intervalId: any;
//   ngOnInit() { this.intervalId = setInterval(() => {/* ... */}, 1000); }
//   ngOnDestroy() { clearInterval(this.intervalId); }
//   // <child-cmp *ngIf="show"></child-cmp>

// Exemple expliqué
// ngOnInit: Lance un minuteur lors de la création du composant.
// ngOnDestroy: Efface le minuteur lorsque le composant est retiré.
// *ngIf: L'activation/désactivation de la condition crée/détruit l'enfant, invoquant les hooks.

@Component({
  selector: 'child-cmp',
  standalone: true,
  template: `<p>Child active</p>`
})
export class Child implements OnInit, OnDestroy {
  intervalId: any;
  ngOnInit() {
    console.log('Child ngOnInit');
    this.intervalId = setInterval(() => console.log('Child alive'), 1000);
  }
  ngOnDestroy() {
    console.log('Child ngOnDestroy');
    clearInterval(this.intervalId);
  }
}

@Component({
  selector: 'app-root49',
  standalone: true,
  imports: [CommonModule, Child],
  template: `
    <h3>Lifecycle Hooks</h3>
    <button (click)="toggle()">Toggle Child</button>
    <child-cmp *ngIf="show"></child-cmp>
  `
})
export class App49 {
  show = true;
  toggle() { this.show = !this.show; }
}

bootstrapApplication(App49);

// Exemple expliqué
// Toggle : Ce bouton permet showd'ajouter/supprimer l'enfant.
// Hooks in action : La création de l'enfant s'exécute ngOnInit; sa suppression s'exécute ngOnDestroy.
// Cleanup : L’effacement de l’intervalle empêche les opérations en arrière-plan après la destruction.
// Remarques :

// Cleanup required : Effacer les intervalles/délais d’expiration et se désabonnerngOnDestroy ; Utiliser le asynctube lorsque cela est possible.
// Heavy work in hooks: : Évitez les travaux coûteux dans les hooks fréquemment appelés (par exemple, ngOnChanges); déboguer/réguler ou reporter aux services.
// Écouteurs manuels : supprimez les écouteurs d’événements que vous ajoutez manuellement lors de la destruction, ou conservez la fonction de nettoyage renvoyée par Renderer2.

//----------------Angular Lifecycle Hooks App49b-----------------------------
@Component({
  selector: 'child-cmp2',
  standalone: true,
  template: `
    <p>Child received: {{ text }}</p>
    <p>Last change: {{ lastPrev || 'âˆ…' }} -> {{ lastCurr || 'âˆ…' }}</p>
  `
})
export class Chld {
  @Input() text = '';
  lastPrev = null;
  lastCurr = null;
  ngOnChanges(changes:any) {
    const c = changes['text'];
    if (c) {
      this.lastPrev = c.previousValue ?? null;
      this.lastCurr = c.currentValue ?? null;
    }
  }
}

@Component({
  selector: 'app-root49b',
  standalone: true,
  imports: [Chld],
  template: `
    <h3>OnChanges</h3>
    <label>Text: <input #i (input)="text=i.value" placeholder="Type here..."></label>
    <child-cmp2 [text]="text"></child-cmp2>
  `
})
export class App49b {
  text = '';
}

bootstrapApplication(App49b);

// Exemple expliqué
// Parent → Enfant : La zone de saisie est mise à jour textdans le parent ; l'enfant la reçoit via [text].
// Enregistrement de modification : L’enfant stocke les dernières valeurs précédentes et actuellesSimpleChanges pour l’affichage.
// Cas limites : Gère les transitions comme undefined → valueou value → ''.

// Remarques :
// Entrées immuables : remplacez les tableaux/objets au lieu de les modifier pour garantir OnChangesl’exécution.
// Avec OnPush : les modifications des références d’entrée déclenchent des vérifications ; les mutations sur place peuvent ne pas le faire — émettre de nouvelles références à partir des parents.
// Inspecter les modifications : à utiliser SimpleChangespour gérer les cas limites (par exemple, valeur indéfinie).

// @ViewChild('box') box!: ElementRef<HTMLInputElement>;
// ngAfterViewInit() { this.box.nativeElement.focus(); }

// Exemple expliqué
// @Input()L'enfant déclare une entrée textà laquelle les parents peuvent se lier.
// ngOnChanges(changes): Reçoit SimpleChangesavec previousValueet currentValuepour chaque entrée modifiée.
// Mises à jour immuables : privilégier le remplacement des références plutôt que la modification sur place pour déclencher la détection des changements.

//----------------Angular Lifecycle Hooks App49c-----------------------------

@Component({
  selector: 'app-root49c',
  standalone: true,
  imports: [CommonModule],
  styles: [`
    .panel { padding: 12px; border: 1px solid #ccc; border-radius: 6px; }
    .row { display: grid; grid-template-columns: 1fr auto; gap: 8px; align-items: center; }
    input { padding: 6px 8px; }
  `],
  template: `
    <h3>ViewChild & AfterViewInit</h3>
    <div #panel class="panel">
      <div class="row">
        <input #box type="text" placeholder="Focused after view init" />
        <button (click)="measure()">Measure</button>
      </div>
      <p>Panel size: {{ size }}</p>
    </div>
  `
})
export class App49c implements AfterViewInit {
  @ViewChild('box') box:any; // ElementRef<HTMLInputElement>
  @ViewChild('panel') panel:any; // ElementRef<HTMLDivElement>
  size = '';

  ngAfterViewInit() {
    // Focus input once view is initialized, then measure panel
    setTimeout(() => {
      this.box?.nativeElement?.focus?.();
      this.measure();
    });
  }

  measure() {
    const el = this.panel?.nativeElement;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    this.size = `${Math.round(rect.width)}Ã—${Math.round(rect.height)}`;
  }
}

bootstrapApplication(App49c);

// Exemple expliqué
// Références multiples : Lit à la fois l'entrée box et le panel conteneur via @ViewChild.
// Différer le travail sur le DOM : Utilisé setTimeoutpour ngAfterViewInitlaisser la vue se stabiliser avant de mesurer.
// measure() : Lit le cadre de délimitation et formate une chaîne de taille.
// Remarques :

// N'utilisez pas le DOM dans le constructeur : la vue n'est pas prête ; effectuez les opérations DOM après ngAfterViewInit.
// Lire trop tôt : @ViewChild c'est undefinedavant ngAfterViewInit— vérifier l'existence ou reporter le travail.


// Initialisation et nettoyage après la visualisation
// Accédez aux références du modèle après l'initialisation de la vue et nettoyez les ressources lorsque le composant est détruit.

// // Example teardown pattern
// sub?.unsubscribe?.();
// clearInterval(intervalId);
// removeListener?.();

// Exemple expliqué
// Démontage : Désabonnement, effacement des intervalles et suppression des écouteurs dans ngOnDestroy.
// Sécurité : Un chaînage optionnel ( ?.) protège contre la perte de poignées.

// Remarques :
// Concentrez-vous et mesurez en toute sécurité : exécutez les lectures/écritures DOM après ngAfterViewInit(ou à l'intérieur setTimeoutpour laisser la vue se stabiliser).
// Observateurs et écouteurs : Déconnectez ResizeObserver/ MutationObserveret supprimez les écouteurs d’événements manuels dans ngOnDestroy.
// Abonnements : utilisez le asynctuyau ; si vous vous abonnez manuellement, désabonnez-vous lors de la destruction (par exemple, takeUntilDestroyed).


//----------------Style Angular App50-----------------------------

// Le style dans Angular utilise des liaisons classe/style dans les modèles et du CSS à portée de composant pour des interfaces utilisateur maintenables et compatibles avec les thèmes.

// Les essentiels du style----
// Liaisons : Utilisez [class.foo]/ [ngClass]pour les classes et [style.prop]/ [ngStyle]pour les styles.
// Thèmes : Modifiez les variables CSS pour basculer entre le mode clair/sombre et les accents.
// Encapsulation : Les styles des composants sont limités par défaut ; utilisez `<script>` :hostet :host-context()`<style>` pour le style de l’hôte/du thème.

// <div [class.active]="isActive" [ngClass]="{ big: big }" [style.color]="color" [ngStyle]="{ padding: pad + 'px' }">...</div>


// Conseil : Utilisez les liaisons de classes plutôt que les styles en ligne pour faciliter la maintenance.
// Importer CommonModulepour ngClass/ ngStyledans les composants autonomes.
// Utilisez les variables CSS pour implémenter efficacement les bascules de thème.
// Encapsulation : les styles des composants sont limités par défaut.
// À utiliser :hostpour styliser la racine du composant et :host-context(.theme-dark)réagir à un thème parent.

// Style de base----

// <div class="box"
//   [class.highlight]="highlight"
//   [ngClass]="{ big: big }"
//   [style.color]="color"
//   [style.borderColor]="color">...</div>

// À utiliser [class.foo]pour les commutateurs booléens simples et [ngClass]lors de l'application de plusieurs classes.
// Utilisez des classes pour une apparence réutilisable.
// À utiliser [style.prop]pour des valeurs numériques ponctuelles ou dynamiques (comme la couleur, la largeur, le remplissage).
// Conservez les styles complexes dans les classes CSS.

// Exemple
@Component({
  selector: 'app-root50',
  standalone: true,
  imports: [CommonModule],
  styles: [`
    .box { padding: 12px; border: 2px solid #ccc; margin-top: 8px; border-radius: 6px; }
    .highlight { background: #fffa8b; }
    .big { font-size: 24px; }
    .toolbar button { margin-right: 6px; }
  `],
  template: `
    <h3>Styling</h3>
    <div class="toolbar">
      <button (click)="toggleHighlight()">Toggle Highlight</button>
      <button (click)="toggleBig()">Toggle Big</button>
      <button (click)="setColor('crimson')">Crimson</button>
      <button (click)="setColor('seagreen')">Green</button>
      <button (click)="setColor('royalblue')">Blue</button>
    </div>

    <div class="box"
      [class.highlight]="highlight"
      [ngClass]="{ big: big }"
      [style.color]="color"
      [style.borderColor]="color">
      Styled box
    </div>
  `
})
export class App50 {
  highlight = false;
  big = false;
  color = 'royalblue';

  toggleHighlight() { this.highlight = !this.highlight; }
  toggleBig() { this.big = !this.big; }
  setColor(c:any) { this.color = c; }
}

bootstrapApplication(App50);

// Exemple expliqué
// Liaisons de classes : Utilise [class.highlight] et [ngClass] pour appliquer des classes conditionnelles.
// Liaisons de styles : Utilise [style.color] et [style.borderColor] pour définir les styles en ligne dynamiques.
// Boutons de contrôle : Permet à l'utilisateur de modifier les styles via des boutons dans la barre d'outils.
// Styles de composant : Définit des styles CSS encapsulés pour le composant.

// [class.highlight]: Inverse la highlightclasse avec un booléen.
// [ngClass]: Applique plusieurs classes d'un objet (par exemple, { big: big }).
// [style.color]/ [style.borderColor]: Lier les propriétés de style à l'élément courant color.
// Barre d'outils : Les boutons mettent à jour l'état des composants pour illustrer les liaisons.

// Liaisons sur la classe littérale : leur utilisation class="..."conjointe [ngClass]permet de remplacer les classes.
// Utilisez [class.foo]/ [ngClass]pour les bascules prévisibles.
// Valeurs booléennes : évitez les booléens de type chaîne de caractères comme [class.active]="'false'".
// Lier les booléens réels : [class.active]="isActive".
// Importez CommonModule : ngClass / ngStylevivez dans CommonModulepour les composants autonomes.



//----------------Style dynamique App51-----------------------------

// <div [ngClass]="{ fancy: fancy, rounded: rounded }"
//      [ngStyle]="{ color: color, padding: pad + 'px' }">...</div>

// La liaison bidirectionnelle avec commandes vous permet de modifier les styles en direct.
// [ngClass]Permet de basculer les classes en fonction de valeurs booléennes et [ngStyle]de définir plusieurs propriétés de style simultanément.

// Conseil : Pour des performances et une clarté optimales, veillez à ce que les objets de style soient petits et ciblés.
// Privilégiez les classes permettant des changements visuels plus importants.

// Exemple
@Component({
  selector: 'app-root51',
  standalone: true,
  imports: [CommonModule, FormsModule],
  styles: [`
    .box { border: 2px solid #ccc; margin-top: 12px; border-radius: 6px; transition: all .15s ease-in-out; }
    .fancy { box-shadow: 0 2px 8px rgba(0,0,0,.15); background: #f9fbff; }
    .rounded { border-radius: 14px; }
    .toolbar { display: flex; gap: 10px; align-items: center; flex-wrap: wrap; }
    .toolbar label { display: inline-flex; align-items: center; gap: 6px; }
  `],
  template: `
    <h3>Dynamic Styling</h3>

    <div class="toolbar">
      <label><input type="checkbox" [(ngModel)]="fancy"> Fancy</label>
      <label><input type="checkbox" [(ngModel)]="rounded"> Rounded</label>
      <label>Color <input type="color" [(ngModel)]="color"></label>
      <label>Padding <input type="range" min="0" max="40" [(ngModel)]="padding"> {{ padding }}px</label>
      <label>Font Size <input type="range" min="12" max="36" [(ngModel)]="fontSize"> {{ fontSize }}px</label>
    </div>

    <div class="box"
      [ngClass]="{ fancy: fancy, rounded: rounded }"
      [ngStyle]="{
        color: color,
        borderColor: color,
        padding: padding + 'px',
        fontSize: fontSize + 'px'
      }">
      Styled box
    </div>
  `
})
export class App51 {
  fancy = true;
  rounded = false;
  color = '#4169e1';
  padding = 12;
  fontSize = 18;
}

bootstrapApplication(App51);

// Exemple expliqué
// [(ngModel)]Liaison bidirectionnelle des contrôles de formulaire aux champs des composants.
// [ngClass]: Bascules fancy/ roundedbasées sur des booléens.
// [ngStyle]: Définit plusieurs propriétés de style simultanément à partir de l'état du composant.

// Limitez la taille de ngStyle : les objets de style en ligne volumineux deviennent difficiles à gérer.
// Déplacez la plupart des styles dans des classes CSS et ne liez que les éléments dynamiques.


//----------------Style Encapsulation App52-----------------------------

// Les styles des composants sont par défaut limités à leur élément hôte.
// Utilisez :host-le :host-context()pour un style adapté à l'hôte et au thème.

// Modes : le mode par défaut est Emulated.
// À utiliser Noneavec parcimonie pour les styles globaux (par exemple, les remplacements de styles tiers).
// ShadowDomisole complètement les styles.

// Style de l'hôte : à utiliser :hostplutôt que de sélectionner des balises conteneurs.
// Combinez avec des classes sur l'hôte pour les variantes (par exemple, :host(.dense)).

// Contexte du thème : à utiliser :host-context(.theme-dark)pour s’adapter aux thèmes parents sans fuite de CSS globale.
// Évitez les sélecteurs imbriqués : ne vous fiez pas aux .parent .childchaînes à l’intérieur des composants.
// Exposez plutôt les jetons via des variables CSS.

// Thème avec variables CSS

// <div [class.theme-dark]="dark" class="toolbar">
//   <button (click)="dark = !dark">Toggle {{ dark ? 'Light' : 'Dark' }}</button>
//   <button (click)="setAccent('#e91e63')">Pink</button>
//   <button (click)="setAccent('#00b894')">Green</button>
//   <button (click)="setAccent('#ff9800')">Orange</button>
//   <span class="swatch" [style.background]="accent"></span>
// </div>

// <div class="box" [style.--accent]="accent">
//   This box follows the current theme and accent color.
// </div>

// Les variables CSS sont comme des pots de peinture que vous pouvez intervertir lors de l'exécution.
// Basculez une classe pour changer de compartiment (clair/sombre) et liez la variable d'accentuation pour des changements de thème instantanés.
// Utilisez des variables pour les couleurs, l'espacement et les ombres afin que les composants puissent réagir aux changements de thème sans modification du code.

// Exemple

@Component({
  selector: 'app-root52',
  standalone: true,
  imports: [CommonModule],
  styles: [`
    :host { --bg: #ffffff; --fg: #222; --accent: #4169e1; }
    .theme-dark { --bg: #121212; --fg: #eaeaea; --accent: #4f8cff; }
    .toolbar { display: flex; gap: 8px; align-items: center; }
    .swatch { width: 18px; height: 18px; border-radius: 50%; border: 1px solid #ccc; display: inline-block; vertical-align: middle; }
    .box { margin-top: 10px; padding: 14px; border-radius: 8px; border: 2px solid var(--accent); background: var(--bg); color: var(--fg); transition: all .15s ease-in-out; }
    button { padding: 6px 10px; }
  `],
  template: `
    <h3>Theme with CSS Variables</h3>
    <div [class.theme-dark]="dark" class="toolbar">
      <button (click)="dark = !dark">Toggle {{ dark ? 'Light' : 'Dark' }}</button>
      <button (click)="setAccent('#e91e63')">Pink</button>
      <button (click)="setAccent('#00b894')">Green</button>
      <button (click)="setAccent('#ff9800')">Orange</button>
      <span class="swatch" [style.background]="accent"></span>
    </div>

    <div class="box" [style.--accent]="accent">
      This box follows the current theme and accent color.
    </div>
  `
})
export class App52 {
  dark = false;
  accent = '#4169e1';

  setAccent(c: string) { this.accent = c; }
}

bootstrapApplication(App52);

// Exemple expliqué
// Jetons (token) de thème : les variables CSS (par exemple, --bg, --fg, --accent) définissent le thème.
// Bascule : L'ajout de cette touche theme-darkà la barre d'outils inverse les valeurs des variables.
// [style.--accent]: Lie une propriété CSS personnalisée ; la boîte la lit via var(--accent).

// N’utilisez pas de couleurs codées en dur : lier des couleurs littérales (par exemple, [style.color]="'red'") nuit à la thématique.
// Utilisez les variables et les classes CSS.
// Gérez soigneusement la portée des variables : conservez les variables de thème au niveau de l’hôte du composant ou d’un conteneur de thème de niveau supérieur afin d’éviter les conflits.
// Respectez les préférences de l'utilisateur : utilisez cette option @media (prefers-color-scheme: dark)pour définir une valeur par défaut raisonnable, puis autorisez la bascule.
// Jetons de conception : définissez des jetons sémantiques (par exemple, --surface, --text, --accent) et référencez-les dans les composants pour une thématique cohérente.