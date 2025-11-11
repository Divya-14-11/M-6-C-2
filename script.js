class student {
    constructor(name, year , grade) { 
        this.name = name
        this.year = year
        this.grade = grade
    }
    age(){
        var date = new Date()
        return date.getFullYear() - this.year
    }
   
}
var student1 = new student("john","2010","5th")

document.write("MY NAME IS " + student1.name + "AND MY AGE IS " + student1.age() + "AND I AM IN " + student1.grade)

