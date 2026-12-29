export const play = `<article class="play-intro shell"><p class="folio-label"><b aria-hidden="true"></b> Govinda’s experiments</p><h1>Switchyard.</h1><p>Three things to play with, edit, and share.</p>
  <section class="desk" data-desk data-active="knot" aria-labelledby="exhibit-title">
    <div class="desk-head"><span class="panel-name"><i aria-hidden="true"></i> Play desk</span>
      <div class="mode-row" role="group" aria-label="Choose an exhibit" data-enhance hidden>
        <button type="button" data-mode="knot" aria-pressed="true">Knot</button>
        <button type="button" data-mode="pixels" aria-pressed="false">Pixels</button>
        <button type="button" data-mode="signal" aria-pressed="false">Signal</button>
      </div>
    </div>
    <div class="print-area">
      <img data-still src="/assets/knot-print.svg" width="640" height="400" alt="A ribbed vermilion trefoil, printed on lavender.">
      <canvas data-enhance hidden width="640" height="400" aria-describedby="desk-help"></canvas>
      <div class="plate-top"><h2 id="exhibit-title" data-title>Knot press</h2><span aria-hidden="true" class="registration">⌖</span></div>
      <div class="plate-foot"><span data-readout>2 turns / 3 lobes</span><span>0xP / Switchyard</span></div>
    </div>
    <div class="console" data-enhance hidden>
      <label class="dial"><span data-dial-name>Rotation</span><input type="range" min="0" max="359" value="22"><output>22°</output></label>
      <button type="button" data-play aria-pressed="false">Play</button><button type="button" data-copy>Share</button><button type="button" data-save>Save print <span aria-hidden="true">↓</span></button>
    </div>
    <p class="share-status" data-share-status role="status"></p><input type="text" readonly aria-label="Shareable print URL" class="share-field" data-share-field hidden>
    <p data-help id="desk-help" class="desk-help">A study in three-dimensional curves.</p>
  </section>
</article>`;
