import type { Request, Response, NextFunction } from "express";
/** Approved feature paths delegate to one controller; no duplicate business services. */
export function contractAliases(
  req: Request,
  _res: Response,
  next: NextFunction,
) {
  const [path, query] = req.url.split("?");
  let to = path!,
    suffix = query ? "?" + query : "";
  if (
    to === "/auth/account-changes" &&
    req.method === "POST" &&
    req.body &&
    typeof req.body.purpose === "string"
  ) {
    to = "/account/changes/" + encodeURIComponent(req.body.purpose);
    const { purpose, ...body } = req.body;
    req.body = body;
  }
  to = to
    .replace(/^\/catalog\/products(?=\/|$)/, "/buyer/products")
    .replace(/^\/catalog\/stores\//, "/buyer/stores/");
  const storeProducts = to.match(/^\/buyer\/stores\/([^/]+)\/products$/);
  if (storeProducts) {
    to = "/buyer/products";
    suffix =
      (suffix ? suffix + "&" : "?") +
      "storeId=" +
      encodeURIComponent(storeProducts[1]!);
  }
  to = to.replace(
    /^\/(buyer|supplier)\/orders\/([^/]+)\/fulfillment$/,
    "/$1/orders/$2",
  );
  to = to.replace(
    /^\/(buyer|supplier)\/orders\/([^/]+)\/reports$/,
    "/$1/orders/$2/problem-reports",
  );
  req.url = to + suffix;
  next();
}
