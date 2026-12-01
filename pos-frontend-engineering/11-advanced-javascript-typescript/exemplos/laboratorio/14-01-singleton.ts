class Logger {
  private static instancia: Logger | undefined;
  private constructor() {}
  static obter(): Logger { return Logger.instancia ??= new Logger(); }
  log(msg: string): void { console.log(msg); }
}
console.log(Logger.obter() === Logger.obter());
Logger.obter().log("Aplicação iniciada");
