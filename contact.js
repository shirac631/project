const db = require('../util/database');

module.exports = class contact {
    constructor(firstName, lastName, email, phone, subject, message) {
        this.firstName = firstName;
        this.lastName = lastName;
        this.email = email;
        this.phone = phone;
        this.subject = subject;
        this.message = message;
    }

    save() {
        return db.execute(
            'INSERT INTO `nis_db`.`contact` (`firstName`, `lastName`, `email`, `phone`, `subject`, `message`) VALUES (?, ?, ?, ?, ?, ?)',
            [this.firstName, this.lastName, this.email, this.phone, this.subject, this.message]
        );
    }
}