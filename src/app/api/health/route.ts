export function GET() {
  return Response.json(
    {
      status: "ok",
      service: "tycood",
    },
    { status: 200 }
  );
}
