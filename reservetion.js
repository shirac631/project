const db = require('../util/database');

module.exports = class restaurant {
    constructor(fullName, phone, num_of_people, date, time, location, kids, celebration) {
        this.fullName = fullName;
        this.phone = phone;
        this.num_of_people = num_of_people;
        this.date = date;
        this.time = time;
        this.location = location;
        this.kids = kids;
        this.celebration = celebration; 
    }

    save() {
        return db.execute(
            'INSERT INTO `nis_db`.`reservation` (`fullName`, `phone`, `num_of_people`, `date`, `time`, `location`, `kids`, `celebration`) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
            [
                this.fullName || "אורח", 
                this.phone || null, 
                this.num_of_people || null, 
                this.date || null, 
                this.time || null, 
                this.location || null, 
                this.kids === true || this.kids === '1' || this.kids === 1 ? 1 : 0,
                this.celebration || 'none'
            ]
        );
    }
}