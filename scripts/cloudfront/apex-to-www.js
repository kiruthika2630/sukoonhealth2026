// CloudFront Function (viewer request) — redirect sukoonhealth.com → www.sukoonhealth.com
//
// AWS Console: CloudFront → Functions → Create → paste this code → Publish
// Then attach to your distribution: Behaviors → Edit → Viewer request → Function
//
// Also add sukoonhealth.com as an alternate domain name (CNAME) on the distribution.

function handler(event) {
  var request = event.request;
  var hostHeader = request.headers.host;

  if (!hostHeader || !hostHeader.value) {
    return request;
  }

  var host = hostHeader.value.toLowerCase();

  if (host === "sukoonhealth.com") {
    var uri = request.uri || "/";
    var qs = request.querystring;
    var query = "";

    if (qs && Object.keys(qs).length > 0) {
      var parts = [];
      for (var key in qs) {
        if (!Object.prototype.hasOwnProperty.call(qs, key)) continue;
        var entry = qs[key];
        if (entry && entry.multiValue) {
          for (var i = 0; i < entry.multiValue.length; i++) {
            parts.push(
              encodeURIComponent(key) +
                "=" +
                encodeURIComponent(entry.multiValue[i].value)
            );
          }
        } else if (entry && entry.value !== undefined) {
          parts.push(encodeURIComponent(key) + "=" + encodeURIComponent(entry.value));
        }
      }
      if (parts.length > 0) {
        query = "?" + parts.join("&");
      }
    }

    return {
      statusCode: 301,
      statusDescription: "Moved Permanently",
      headers: {
        location: { value: "https://www.sukoonhealth.com" + uri + query },
        "cache-control": { value: "max-age=3600" },
      },
    };
  }

  return request;
}
