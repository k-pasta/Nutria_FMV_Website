---
description: "Το Nutria FMV είναι ένα δωρεάν εργαλείο ανοιχτού κώδικα για διαδραστικές ταινίες: ιστορίες με βίντεο που διακλαδώνονται, φτιαγμένες σε επεξεργαστή κόμβων, όπου ο θεατής επιλέγει τι θα γίνει."
title: Nutria FMV
hide:
  - navigation
  - toc
---

<div class="nutria-hero" markdown>

<img src="../assets/nutria_app_logo.svg" alt="" class="nutria-hero__logo">

# Nutria FMV

**Φτιάξτε διαδραστικές ταινίες: ιστορίες με βίντεο που διακλαδώνονται, όπου
ο θεατής επιλέγει τι θα γίνει.** Ελεύθερο λογισμικό ανοιχτού κώδικα, για
Windows και Linux.

[Λήψη](download.md){ .md-button .md-button--primary }
[Τεκμηρίωση](docs/index.md){ .md-button }

</div>

<div class="nutria-join" markdown>

## Ψηφίζετε σε μια ιστορία;

<form class="nutria-join__form" data-join>
  <label for="room-code">Γράψτε τον κωδικό δωματίου που φαίνεται στην οθόνη</label>
  <div class="nutria-join__row">
    <input id="room-code" name="code" maxlength="4" autocomplete="off"
           autocapitalize="characters" spellcheck="false" required>
    <button type="submit" class="md-button md-button--primary">Είσοδος</button>
  </div>
  <p class="nutria-join__error" hidden>Αυτός δεν είναι κωδικός δωματίου: είναι τέσσερα γράμματα.</p>
</form>

</div>

<div class="nutria-showcase" markdown>

## Τι μπορείτε να φτιάξετε

<div class="nutria-feature" markdown>

![Το γράφημα της ιστορίας: κάθε βίντεο ένας κόμβος, κάθε σύνδεση ένας δρόμος](../assets/screenshots/story-graph.png)

<div markdown>

<span class="nutria-feature__tag">Χωρίς προγραμματισμό</span>

### Διαδραστικές ταινίες, εύκολα

Ρίξτε τα βίντεό σας. Τραβήξτε γραμμές. Έτοιμο. Ένα βίντεο είναι κόμβος, μια επιλογή μια γραμμή: ένα βίντεο που τελειώνει με ερώτηση έχει μία έξοδο για κάθε απάντηση, και χρονόμετρα, προεπιλεγμένες απαντήσεις και παύσεις είναι ρυθμίσεις, όχι κώδικας.

[Γρήγορο ξεκίνημα](docs/getting-started.md)

</div>
</div>

<div class="nutria-feature nutria-feature--flip" markdown>

![Το κεντρικό μενού, σχεδιασμένο πάνω σε ένα καρέ της ταινίας](../assets/screenshots/menu-designer.png)

<div markdown>

<span class="nutria-feature__tag">Ισχυρός επεξεργαστής μενού</span>

### Σχεδιάστε τα δικά σας μενού

Μενού, οθόνες απαντήσεων, γραμματοσειρές, χρονόμετρα, εφέ: φτιαγμένα με το χέρι, ακριβώς όπως θα φανούν. Το κεντρικό μενού, η παύση, οι ρυθμίσεις, τα αποθηκευμένα παιχνίδια, οι υπότιτλοι και οι τίτλοι τέλους παίρνουν το ύφος της ιστορίας σας, και ό,τι βλέπετε στον σχεδιαστή, αυτό βλέπει και το κοινό.

[Σχεδιασμός οθονών](docs/guides/screens.md)

</div>
</div>

<div class="nutria-feature" markdown>

![Μια απάντηση που εμφανίζεται μόνο αφού μαζέψει κανείς ένα μήλο](../assets/screenshots/conditions.png)

<div markdown>

<span class="nutria-feature__tag">Βάθος όταν το θέλετε</span>

### Κάτι παραπάνω από διακλαδωμένα βίντεο

Επιλογές που θυμούνται. Κρατήστε σκορ, κουβαλήστε ένα σακίδιο, δώστε μια απάντηση μόνο σε όσους βρήκαν το κλειδί: οι μεταβλητές είναι ένα μενού μακριά, και μια συνθήκη είναι μια γραμμή (*νομίσματα · ≥ · 3*) ή μια σύντομη έκφραση πάνω από μια απάντηση (`μήλα ≥ 1`).

[Μεταβλητές και συνθήκες](docs/guides/variables.md)

</div>
</div>

<div class="nutria-feature nutria-feature--flip" markdown>

![Μια ιστορία του Twine μετά την εισαγωγή της στο Maker](../assets/screenshots/twine-import.png)

<div markdown>

<span class="nutria-feature__tag">Συνεργασία με το Twine (beta)</span>

### Γράψτε στο Twine, γυρίστε στο Nutria

Γράψτε και δοκιμάστε τις διακλαδώσεις στο Twine και μετά φέρτε την ιστορία εδώ. Οι ιστορίες SugarCube και Harlowe έρχονται ως κόμβοι, απαντήσεις και συνθήκες.

[Από το Twine](docs/guides/twine.md)

</div>
</div>

</div>

<div class="grid cards" markdown>

-   **Υπότιτλοι σε κάθε γλώσσα**

    ---

    Συνδέστε αρχεία `.srt` στα βίντεό σας, ένα για κάθε γλώσσα. Ο θεατής
    διαλέγει τη δική του.
    [Περισσότερα](docs/guides/music-and-subtitles.md#subtitles)

-   **Μουσική που κυλά**

    ---

    Η μουσική υπόκρουση περνά από σκηνή σε σκηνή, δένει ομαλά με το
    επόμενο κομμάτι, σβήνει όταν το ορίσετε.
    [Περισσότερα](docs/guides/music-and-subtitles.md)

-   **Πατήστε F5, δείτε το**

    ---

    Η ιστορία παίζει μέσα στον επεξεργαστή, από την αρχή ή από
    οποιονδήποτε κόμβο, με τις μεταβλητές σε κοινή θέα.
    [Περισσότερα](docs/maker/play-mode.md)

-   **Μοιραστείτε τη**

    ---

    Ένα αυτόνομο παιχνίδι για Windows με δικό του όνομα και εικονίδιο, ένα
    μόνο `.fmvpack`, ή ένα `.fmv` για το Player. Έρχονται κι άλλες μορφές.
    [Περισσότερα](docs/maker/exporting.md)

-   **Παίξτε με φίλους (beta)**

    ---

    Ανοίξτε ένα δωμάτιο, και όλοι ψηφίζουν από το κινητό τους. Χωρίς
    εφαρμογή, χωρίς λογαριασμό, χωρίς στήσιμο.
    [Περισσότερα](docs/player/audience-voting.md)

-   **Σε κάθε πλατφόρμα**

    ---

    Windows και Linux σήμερα, Android στη συνέχεια. Στη διαδρομή για τη
    δουλειά, στην τάξη.

-   **Ελεύθερο όπως η ελευθερία**

    ---

    Maker, Player, ιστότοπος και διακομιστής ψηφοφορίας: όλα GPLv3, τίποτα
    ιδιοταγές, καμία παρακολούθηση. Τίποτα δεν φεύγει από τον υπολογιστή
    σας εκτός αν ανοίξετε δωμάτιο.

-   **Θέλετε μόνο να παίξετε;**

    ---

    Πάρτε το Nutria FMV Player και ανοίξτε όποια ιστορία έχει φτιαχτεί με
    το Maker. [Λήψη](download.md)

</div>

Το Nutria FMV διατίθεται με την άδεια GPLv3. Ο πηγαίος κώδικάς του είναι στο
GitHub: [Maker](https://github.com/k-pasta/Nutria_FMV_Maker) (μαζί με τον διακομιστή ψηφοφορίας),
[Player](https://github.com/k-pasta/Nutria_FMV_Player) και
[ιστότοπος](https://github.com/k-pasta/Nutria_FMV_Website).

<small>Πλάνα στις εικόνες: [Big Buck Bunny](https://peach.blender.org/)
© Blender Foundation, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/deed.el).</small>
