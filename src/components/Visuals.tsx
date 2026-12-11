/** Stand-in visuals for projects without a screenshot. Pure markup + CSS. */

export function RedisVisual() {
  return (
    <div className="mock mock-redis" role="img" aria-label="Terminal session talking to a hand-built Redis server">
      <div className="mock-bar">
        <span className="mock-dots">
          <i />
          <i />
          <i />
        </span>
        <img src="/images/redis-logo.svg" alt="" className="redis-logo" width={64} height={20} />
      </div>
      <pre className="term">
        <span className="faint">$</span> ./server{"\n"}
        <span className="mint">listening on 0.0.0.0:1234 · poll() loop</span>
        {"\n"}
        <span className="faint">client says:</span> hello1{"\n"}
        <span className="faint">client says:</span> hello2{"\n"}
        <span className="faint">client says:</span> hello3{"\n"}
        {"\n"}
        <span className="faint">$</span> ./client{"\n"}
        <span className="pink">server says: world</span>
        <span className="amber">  ×3, pipelined</span>
        {"\n"}
        <span className="faint">$</span> <span className="cursor-block" />
      </pre>
    </div>
  );
}
