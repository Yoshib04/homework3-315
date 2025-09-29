export function changePage(pageName) {
  if (pageName === "") {
    $.get("pages/home.html", (data) => {
      $(".app").html(data);
    }).fail((error) => {
      Swal.fire({
        title: "Home Page Missing",
        text: "The home page could not be found.",
        icon: "error"
      });
    });
  } else {
    $.get("pages/" + pageName + ".html", (data) => {
      $(".app").html(data);
    }).fail((error) => {
      Swal.fire({
        title: `${pageName} Page Missing`,
        text: "The requested page could not be found.",
        icon: "error"
      });
    });
  }
}