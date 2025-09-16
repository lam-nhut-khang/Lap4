let url = location.host; // để chạy được cả local và online

// Responsive table plugin
$("table").rtResponsiveTables();

// ----------------- ADD DRUG -----------------
$("#add_drug").submit(function (event) {
  alert($("#name").val() + " sent successfully!");
});

// ----------------- UPDATE DRUG -----------------
$("#update_drug").submit(function (event) {
  event.preventDefault();

  const unindexed_array = $(this).serializeArray();
  const data = {};

  $.map(unindexed_array, function (n) {
    data[n["name"]] = n["value"];
  });

  const request = {
    url: `http://${url}/api/drugs/${data.id}`, // http khi chạy local
    method: "PUT",
    data: data,
  };

  $.ajax(request)
    .done(function () {
      alert(data.name + " updated successfully!");
      window.location.href = "/manage"; // quay lại trang manage
    })
    .fail(function (xhr) {
      let errMsg = "Update failed!";
      if (xhr.responseJSON && xhr.responseJSON.message) {
        errMsg = xhr.responseJSON.message;
      }
      alert(errMsg);
      console.error("Error updating drug:", xhr);
    });
});

// ----------------- DELETE DRUG -----------------
if (window.location.pathname === "/manage") {
  $("table tbody td a.delete").click(function () {
    const id = $(this).attr("data-id");
    const $row = $(this).closest("tr"); // lấy dòng hiện tại

    const request = {
      url: `http://${url}/api/drugs/${id}`,
      method: "DELETE",
    };

    if (confirm("Do you really want to delete this drug?")) {
      $.ajax(request)
        .done(function () {
          alert("Drug deleted successfully!");
          $row.remove(); // xóa luôn dòng khỏi bảng mà không cần reload
        })
        .fail(function (xhr) {
          let errMsg = "Delete failed!";
          if (xhr.responseJSON && xhr.responseJSON.message) {
            errMsg = xhr.responseJSON.message;
          }
          alert(errMsg);
          console.error("Error deleting drug:", xhr);
        });
    }
  });
}

// ----------------- PURCHASE DRUG -----------------
if (window.location.pathname === "/purchase") {
  $("#drug_days").submit(function (event) {
    event.preventDefault();

    const days = parseInt($("#days").val(), 10);
    if (!Number.isInteger(days) || days <= 0) {
      alert("Please enter a valid number of days (>0).");
      return;
    }

    $.ajax({
      url: `http://${url}/api/purchase`,
      method: "POST",
      data: { days: days },
    })
      .done(function (response) {
        const $tbody = $("#purchase_table tbody");
        $tbody.empty();

        response.forEach(function (drug) {
          $tbody.append(`
            <tr>
              <td>${drug.name}</td>
              <td>${drug.perDay}</td>
              <td>${drug.days}</td>
              <td>${drug.totalTablets}</td>
              <td>${drug.cardsNeeded}</td>
              <td>${drug.packsNeeded}</td>
              <td>${drug.dosage}</td>
            </tr>
          `);
        });

        $("#purchase_table").show();
      })
      .fail(function (xhr) {
        let errMsg = "Cannot calculate purchase.";
        if (xhr.responseJSON && xhr.responseJSON.message) {
          errMsg = xhr.responseJSON.message;
        }
        alert("Error: " + errMsg);
        console.error("Error in purchase:", xhr);
      });
  });
}
