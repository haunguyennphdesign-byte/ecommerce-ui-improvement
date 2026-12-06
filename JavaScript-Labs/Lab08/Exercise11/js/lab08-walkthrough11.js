/* Exercise 8.11 - Arrays of objects */

// define constructor function for Country objects
function Country(name, iso, capital, population) {
    this.name = name;
    this.iso = iso;
    this.capital = capital;
    this.population = population;
}

// create an array of country objects
var countries = [
    new Country("Bahamas", "BS", "Nassau", 301790),
    new Country("Canada", "CA", "Ottawa", 33679000),
    new Country("Germany", "DE", "Berlin", 81802257),
];

// you can also push each new country object onto the end of the array
countries.push(new Country("Spain", "ES", "Madrid", 46505963));
countries.push(new Country("United Kingdom", "GB", "London", 62348447));

/* Bước 1-4 (các cách truy cập thuộc tính, giữ lại để tham khảo):
   for (i = 0; i < countries.length; i++) { document.write(countries[i].name); document.write("<br>"); }
   var c = countries[i];  document.write(c.name);
   document.write(c["name"]);
   var temp = "name";     document.write(c[temp]);                                           */

// Bước 5: duyệt từng quốc gia và dùng vòng lặp for..in để in mọi thuộc tính
for (i = 0; i < countries.length; i++) {
    var c = countries[i];
    document.write("<div class='box'>");
    document.write("<img src='../flags/" + c.iso + ".png' class='boxImg'>");
    for (var propertyName in c) {
        document.write("<strong>");
        document.write(propertyName + ": ");
        document.write("</strong>");
        document.write(c[propertyName]);
        document.write("<br>");
    }
    document.write("</div>");
}
