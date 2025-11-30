function myFunction() {
  document.getElementById("portions").innerHTML =
      "<li>4 cups sugar</li>"+
      "<li>3 1/2cups flour</li>"+
      "<li>1 1/2 cups cocoa powder</li>"+
      "<li>3 tsps baking powder</li>"+
      "<li>3 tsps baking soda</li>"+
      "<li>2 tsps salt</li>"+
      "<li>4 eggs</li>"+
      "<li>2 cup milk</li>"+
      "<li>1 cup vegtable oil</li>"+
      "<li>4 tsp vanilla extract</li>"+
      "<li>2 cup boiling water</li>";
}
function comments() {
  let x = document.getElementById("myInput").value;
  document.getElementById("review").innerHTML = "You wrote: " + x;
}


function dropdown() {
  let x = document.getElementById("mySelect").value;
  document.getElementById("demo").innerHTML = "Precalienta el horno a 175 °C. Engrasa y enharina dos moldes redondos para hornear de 23 cm. Mezcla 2 tazas de azúcar, 1 3/4 tazas de harina, 3/4 taza de cacao HERSHEY'S, 1 1/2 cucharaditas de polvo para hornear, 1 1/2 cucharaditas de bicarbonato de sodio y 1 cucharadita de sal en un tazón grande. Agrega 2 huevos, 1 taza de leche, 1/2 taza de aceite vegetal y 2 cucharaditas de vainilla; bate a velocidad media durante 2 minutos. Agrega 1 taza de agua hirviendo (la masa quedará líquida). Vierte la masa en los moldes preparados. Hornea de 30 a 35 minutos o hasta que al insertar un palillo en el centro, este salga limpio. Deja enfriar 10 minutos; retira de los moldes y colócalos sobre una rejilla. Deja enfriar completamente.Cubre con el glaseado de chocolate Perfectly Chocolate Frosting.";
}

