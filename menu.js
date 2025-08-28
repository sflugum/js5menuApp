// 1 array, 2 classes, option to create, view, and delete

class Book {
    constructor(title, genre) {
        this.title = title;
        this.genre = genre;
    }

    describe() {
        return `${this.title} is a ${this.genre} book`;
    }
}

class Library {
    constructor(name) {
        this.name = name;
        this.books = [];
    }

    addBook(book) {
        if (book instanceof Book) {
            this.books.push(book);
        } else {
            throw new Error(`You can only add an instance of Book. Argument is not a book: ${book}.`);
        }
    }

    describe() {
        return `${this.name} has ${this.books.length} books.`;
    }
}

class Menu {
    constructor() {
        this.libraries = [];
        this.selectedLibrary = null;
    }

    start() {
        let selection = this.showMainMenuOptions();

        while (selection != 0) {
            switch (selection) {
                case '1':
                    this.addLibrary();
                    break;
                case '2':
                    this.viewLibrary();
                    break;
                case '3':
                    this.deleteLibrary();
                    break;
                case '4':
                    this.displaylibraries();
                    break;
                default:
                    selection = 0;
                    break;
            }
            selection = this.showMainMenuOptions();
        }
        alert('Goodbye');
    }

    showMainMenuOptions() {
        return prompt(`
            0) exit
            1) add new library
            2) view library
            3) delete library
            4) display all libraries
            `);
    }

    showLibraryMenuOptions(libraryInfo) {
        return prompt(`
            0) back
            1) add book
            2) delete book
            ---------------------
            ${libraryInfo}
            `);
    }

    deleteLibrary() {
        let remove = prompt('Enter the index of the library to be deleted.');
        if (remove > -1 && remove < this.libraries.length) {
            this.libraries.splice(remove, 1);
            alert('Library deleted.');
        } else {
            alert('Invalid selection.');
        }
    }

    displaylibraries() {
        let librariesString = '';
        for (let i = 0; i < this.libraries.length; i++) {
            librariesString += i + ') ' + this.libraries[i].name + '\n';
        }
        alert(librariesString);
    }

    addLibrary() {
        let name = prompt('Enter the name for the new library.');
        this.libraries.push(new Library(name));
    }

    viewLibrary() {
        let index = prompt('Enter the index of the library you would like to view');
        if (index > -1 && index < this.libraries.length) {
            this.selectedLibrary = this.libraries[index];
            let description = 'Library Name: ' + this.selectedLibrary.name + '\n';

            for (let i = 0; i < this.selectedLibrary.books.length; i++) {
                description += i + ') ' + this.selectedLibrary.books[i].title
                    + ' - ' + this.selectedLibrary.books[i].genre + '\n';
            }

            let selection = this.showLibraryMenuOptions(description);
            switch (selection) {
                case '1':
                    this.addBook();
                    break;
                case '2':
                    this.deleteBook();
            }
        }
    }

    addBook() {
        let title = prompt('Enter the title of the new book: ');
        let genre = prompt('Enter the genre of the new book');
        this.selectedLibrary.books.push(new Book(title, genre));
        alert(`${title} added to ${this.selectedLibrary.name} library.`);
    }

    deleteBook() {
        let index = prompt('Enter the index of the book you would like to delete');
        if (index > -1 && index < this.selectedLibrary.books.length) {
            this.selectedLibrary.books.splice(index, 1);
             alert(`Book has been deleted from ${this.selectedLibrary.name} library.`);
        }
    }
}

let menu = new Menu();
menu.start();

