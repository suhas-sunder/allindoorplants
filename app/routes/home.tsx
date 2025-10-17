import { useEffect } from "react";
import type { Route } from "./+types/home";

/* ────────────────────────────────────────────────
   SEO META
──────────────────────────────────────────────── */
export const meta: Route.MetaFunction = () => [
  {
    title:
      "AllIndoorPlants – Easy Indoor Plant Care, Styling & Growth Tips for Every Home",
  },
  {
    name: "description",
    content:
      "Learn how to care for your indoor plants the right way. Discover low-light favorites, watering and humidity guides, and plant styling tips to create your perfect indoor jungle.",
  },
  {
    name: "keywords",
    content:
      "indoor plants, houseplant care, plant watering tips, low light houseplants, indoor gardening, plant styling ideas, home greenery, plant humidity, indoor jungle, air purifying plants",
  },
  { name: "robots", content: "index,follow" },
  { name: "theme-color", content: "#2f4632" },
];

/* ────────────────────────────────────────────────
   LANDING PAGE
──────────────────────────────────────────────── */
export default function Index() {
  useEffect(() => {
    document.body.style.background = "#f8faf7";
  }, []);

  return (
    <main className="min-h-screen font-sans text-[#2f4632] bg-[#f8faf7]">
      {/* HERO */}
      <section className="text-center py-16 px-6 border-b border-[#d7e1d8] bg-[#f4f7f3]">
        <h1 className="text-5xl font-extrabold font-[Poppins] text-[#2f4632] tracking-tight">
          AllIndoorPlants
        </h1>
        <p className="text-lg text-[#48644d] max-w-2xl mx-auto mt-4">
          Transform your home into a lush, living sanctuary. Explore guides on
          lighting, watering, humidity, and decor to help your plants thrive
          year-round.
        </p>
        <a
          href="#guides"
          className="mt-8 inline-block bg-[#2f4632] text-pink-100 px-8 py-3 rounded-full font-semibold hover:bg-[#3b6146] transition active:scale-95"
        >
          Explore Plant Guides
        </a>
      </section>

      {/* FEATURED SECTIONS */}
      <section
        id="guides"
        className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-3 gap-10 text-center"
      >
        {[
          {
            icon: "🌤️",
            title: "Light & Placement",
            desc: "Learn how to match plants to your home’s light levels,  from bright windowsills to low-light corners.",
          },
          {
            icon: "💧",
            title: "Watering Made Easy",
            desc: "Master the rhythm of watering. Discover how soil moisture, pot type, and season affect hydration.",
          },
          {
            icon: "🌿",
            title: "Humidity & Growth",
            desc: "Find out how to keep tropical plants happy with simple tricks for boosting air moisture indoors.",
          },
        ].map((item) => (
          <div
            key={item.title}
            className="bg-white rounded-xl border border-[#dbe4dc] p-8 shadow-sm hover:shadow-md transition"
          >
            <div className="text-4xl mb-4">{item.icon}</div>
            <h3 className="font-semibold text-lg text-[#2f4632] mb-2">
              {item.title}
            </h3>
            <p className="text-[#4a6a58] text-sm leading-relaxed">
              {item.desc}
            </p>
          </div>
        ))}
      </section>

      {/* POPULAR PLANTS */}
      <section className="bg-[#f4f8f4] border-t border-b border-[#d7e1d8] py-20 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-bold font-[Poppins] text-[#2f4632] mb-6">
            🌵 Popular Indoor Plants
          </h2>
          <p className="text-[#4a6a58] mb-8 max-w-2xl mx-auto">
            Whether you love leafy greens, succulents, or air-purifying plants,
            these favorites brighten any space and are easy to care for.
          </p>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
            {[
              {
                name: "Monstera Deliciosa",
                tip: "Thrives in bright, indirect light and weekly watering.",
              },
              {
                name: "Snake Plant",
                tip: "Tolerates low light and occasional watering,  nearly indestructible.",
              },
              {
                name: "ZZ Plant",
                tip: "Perfect for low-maintenance homes; survives with little care.",
              },
              {
                name: "Pothos",
                tip: "Great for hanging baskets, fast-growing and forgiving.",
              },
              {
                name: "Peace Lily",
                tip: "Prefers humid air and partial shade, purifies air efficiently.",
              },
              {
                name: "Spider Plant",
                tip: "Ideal for beginners; resilient and self-propagating.",
              },
            ].map((plant) => (
              <div
                key={plant.name}
                className="bg-white rounded-lg p-6 border border-[#dbe4dc] shadow-sm hover:shadow-md transition"
              >
                <h4 className="font-semibold text-[#2f4632] mb-2">
                  {plant.name}
                </h4>
                <p className="text-[#4a6a58] text-sm">{plant.tip}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="max-w-5xl mx-auto px-6 py-20 text-center">
        <h2 className="text-3xl font-bold font-[Poppins] mb-6 text-[#2f4632]">
          Why Bring Nature Indoors?
        </h2>
        <p className="text-[#4a6a58] leading-relaxed max-w-3xl mx-auto mb-8">
          Indoor plants don’t just decorate your home, they boost mood, reduce
          stress, and improve air quality. From leafy vines to compact
          succulents, each plant adds life and calm to your living space.
        </p>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
          {[
            {
              emoji: "💚",
              title: "Air Purification",
              desc: "Plants absorb carbon dioxide and filter airborne toxins, keeping indoor air fresh.",
            },
            {
              emoji: "😌",
              title: "Stress Reduction",
              desc: "Studies show caring for plants lowers anxiety and improves mental health.",
            },
            {
              emoji: "🌞",
              title: "Aesthetic Warmth",
              desc: "Greenery softens modern interiors, adding warmth and natural texture to your home.",
            },
          ].map((b) => (
            <div
              key={b.title}
              className="bg-[#ffffff] rounded-lg p-6 border border-[#dbe4dc] shadow-sm hover:shadow-md transition"
            >
              <div className="text-4xl mb-3">{b.emoji}</div>
              <h4 className="font-semibold text-lg mb-2 text-[#2f4632]">
                {b.title}
              </h4>
              <p className="text-[#4a6a58] text-sm">{b.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section
        id="indoor-plant-guide"
        className="max-w-5xl mx-auto px-6 py-20 text-[#2f4632] leading-relaxed space-y-10"
      >
        <header className="text-center space-y-3">
          <h2 className="text-3xl font-bold font-[Poppins]">
            🌿 The Complete Indoor Plant Care & Styling Guide
          </h2>
          <p className="text-[#435c45] max-w-3xl mx-auto">
            Learn everything about nurturing, styling, and keeping your
            houseplants healthy. From watering and light to soil mixes and
            seasonal care, this guide helps you create a calm, thriving indoor
            jungle.
          </p>
        </header>

        {/* LIGHT */}
        <div>
          <h3 className="text-2xl font-semibold mb-2">
            ☀️ Understanding Light
          </h3>
          <p>
            Light determines how your plants grow. Every indoor plant species
            evolved under different light levels, so matching your home’s
            lighting to the right plant makes all the difference. Bright,
            indirect light suits{" "}
            <em>Monstera, Fiddle Leaf Fig, and Peace Lily</em>; low-light
            survivors include <em>Snake Plant, ZZ Plant, and Pothos</em>.
            Succulents and cacti love direct sun near south-facing windows.
          </p>
          <ul className="list-disc pl-6 mt-2 space-y-1">
            <li>Sharp shadow → bright light</li>
            <li>Soft shadow → medium light</li>
            <li>Barely visible shadow → low light</li>
          </ul>
        </div>

        {/* WATERING */}
        <div>
          <h3 className="text-2xl font-semibold mb-2">
            💧 Watering the Right Way
          </h3>
          <p>
            Overwatering is the most common issue. Always test soil moisture
            first, insert your finger about an inch deep; water only if it feels
            dry. Let excess water drain and avoid leaving pots in standing
            water. Succulents prefer to dry out completely, while tropical
            plants like ferns and calatheas enjoy slightly moist soil.
          </p>
        </div>

        {/* HUMIDITY */}
        <div>
          <h3 className="text-2xl font-semibold mb-2">
            🌡️ Humidity and Temperature Balance
          </h3>
          <p>
            Most houseplants thrive in 40–60 % humidity at 18–26 °C (65–80 °F).
            Use a humidifier, group plants together, or set pots on pebble trays
            with water to raise humidity naturally. Keep them away from cold
            drafts and direct heaters.
          </p>
        </div>

        {/* SOIL */}
        <div>
          <h3 className="text-2xl font-semibold mb-2">
            🌱 Soil, Drainage & Repotting
          </h3>
          <p>
            Good soil keeps roots strong. Use airy, well-draining mixes:
            tropicals like coco-coir blends, succulents prefer sandy soil, and
            ferns appreciate moisture- retentive compost. Repot every 12–18
            months into a slightly larger container with fresh mix. Add charcoal
            or pebbles at the base for drainage and airflow.
          </p>
        </div>

        {/* FERTILIZER */}
        <div>
          <h3 className="text-2xl font-semibold mb-2">
            🌸 Feeding for Healthy Growth
          </h3>
          <p>
            Fertilize with a balanced 10-10-10 liquid feed every 3–4 weeks
            during spring and summer. Pause in winter when growth slows. Organic
            options like worm castings or compost tea add nutrients gently
            without risk of root burn.
          </p>
        </div>

        {/* STYLING */}
        <div>
          <h3 className="text-2xl font-semibold mb-2">
            🪴 Styling Your Indoor Jungle
          </h3>
          <p>
            Plants are living decor. Mix heights, tall palms with trailing
            pothos, and vary textures for contrast. Use terracotta pots, woven
            baskets, or matte ceramics to match your space. Cluster plants in
            groups of three for a natural, balanced feel, leaving room for air
            and light between them.
          </p>
        </div>

        {/* PROBLEMS */}
        <div>
          <h3 className="text-2xl font-semibold mb-2">
            🌾 Common Plant Problems
          </h3>
          <table className="w-full border border-gray-200 text-sm mt-2">
            <thead className="bg-[#f4f7f4] text-[#294532]">
              <tr>
                <th className="border p-2 text-left">Issue</th>
                <th className="border p-2 text-left">Cause</th>
                <th className="border p-2 text-left">Solution</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border p-2">Yellow leaves</td>
                <td className="border p-2">Overwatering</td>
                <td className="border p-2">Let soil dry, improve drainage</td>
              </tr>
              <tr>
                <td className="border p-2">Brown tips</td>
                <td className="border p-2">Low humidity</td>
                <td className="border p-2">Mist leaves or use humidifier</td>
              </tr>
              <tr>
                <td className="border p-2">Drooping stems</td>
                <td className="border p-2">Underwatering or cold air</td>
                <td className="border p-2">Water and move to warmer spot</td>
              </tr>
              <tr>
                <td className="border p-2">White crust</td>
                <td className="border p-2">Mineral buildup</td>
                <td className="border p-2">Flush soil or use filtered water</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* BEST PLANTS */}
        <div>
          <h3 className="text-2xl font-semibold mb-2">
            🌻 Best Indoor Plants for Every Space
          </h3>
          <ul className="list-disc pl-6 space-y-1">
            <li>
              <strong>Low-light rooms:</strong> ZZ Plant, Snake Plant, Pothos
            </li>
            <li>
              <strong>Bright kitchens:</strong> Aloe Vera, String of Hearts,
              Herbs
            </li>
            <li>
              <strong>Offices:</strong> Peace Lily, Chinese Evergreen
            </li>
            <li>
              <strong>Bathrooms:</strong> Ferns, Orchids, Air Plants
            </li>
            <li>
              <strong>Bedrooms:</strong> Lavender, Areca Palm, Golden Pothos
            </li>
          </ul>
        </div>

        {/* YEARLY CARE */}
        <div>
          <h3 className="text-2xl font-semibold mb-2">
            🌼 Year-Round Plant Care Routine
          </h3>
          <table className="w-full border border-gray-200 text-sm mt-2">
            <thead className="bg-[#f4f7f4]">
              <tr>
                <th className="border p-2 text-left">Season</th>
                <th className="border p-2 text-left">Tasks</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border p-2 font-semibold">Spring</td>
                <td className="border p-2">
                  Repot, prune, and fertilize new growth
                </td>
              </tr>
              <tr>
                <td className="border p-2 font-semibold">Summer</td>
                <td className="border p-2">
                  Water more often, watch for pests
                </td>
              </tr>
              <tr>
                <td className="border p-2 font-semibold">Autumn</td>
                <td className="border p-2">Reduce feeding, clean leaves</td>
              </tr>
              <tr>
                <td className="border p-2 font-semibold">Winter</td>
                <td className="border p-2">
                  Avoid overwatering, keep away from cold drafts
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* WHY */}
        <div>
          <h3 className="text-2xl font-semibold mb-2">
            🌺 Why Indoor Gardening Matters
          </h3>
          <p>
            Caring for plants reduces stress, improves air quality, and adds
            mindfulness to your routine. Watching new leaves unfurl connects you
            to nature and helps build calm focus throughout the day. Indoor
            plants are more than decor, they’re a lifestyle of patience, care,
            and steady growth.
          </p>
        </div>

        {/* FUTURE */}
        <div>
          <h3 className="text-2xl font-semibold mb-2">
            🧭 What’s Next for AllIndoorPlants
          </h3>
          <p>
            Coming soon: interactive tools such as a{" "}
            <strong>Light & Water Calculator</strong>, custom{" "}
            <strong>Care Scheduler</strong>, and AI-powered{" "}
            <strong>Plant Identifier</strong>. Stay tuned for personalized plant
            insights and seasonal maintenance reminders to help every home grow
            greener.
          </p>
        </div>
      </section>

      <section
        id="indoor-plant-deep-dive"
        className="max-w-5xl mx-auto px-6 py-20 text-[#2f4632] leading-relaxed space-y-10"
      >
        <header className="text-center space-y-3">
          <h2 className="text-3xl font-bold font-[Poppins]">
            🌿 Advanced Indoor Plant Tips, Placement & Design Inspiration
          </h2>
          <p className="text-[#435c45] max-w-3xl mx-auto">
            Once you’ve mastered watering and light, the next step is turning
            your space into a thriving ecosystem. Explore expert planting
            strategies, styling trends, and modern care tools for every home
            environment.
          </p>
        </header>

        {/* PLANT PLACEMENT */}
        <div>
          <h3 className="text-2xl font-semibold mb-2">
            🏡 Perfect Placement for Every Room
          </h3>
          <p>
            A plant’s position can make or break its growth. Matching each plant
            to the right room conditions creates harmony between your décor and
            its biology. Bright kitchens love herbs, aloe, or peperomia. Living
            rooms suit tall showpieces like rubber plants or fiddle leaf figs.
            Bedrooms thrive with calming species such as lavender or areca palm
            that naturally purify air.
          </p>
          <ul className="list-disc pl-6 mt-2 space-y-1">
            <li>
              <strong>South-facing rooms:</strong> Great for succulents, citrus,
              or any sun-loving plant.
            </li>
            <li>
              <strong>North-facing windows:</strong> Choose hardy varieties such
              as pothos, peace lilies, or cast-iron plants.
            </li>
            <li>
              <strong>Bathrooms:</strong> Ferns and orchids thrive in humid air.
            </li>
            <li>
              <strong>Home offices:</strong> Snake plants, ZZ plants, and bonsai
              trees add focus and calm.
            </li>
          </ul>
        </div>

        {/* PLANT GROUPING */}
        <div>
          <h3 className="text-2xl font-semibold mb-2">
            🌱 How to Group Plants Effectively
          </h3>
          <p>
            Grouping plants isn’t just about aesthetics,  it helps maintain
            humidity, reduces watering frequency, and promotes healthier growth.
            Combine plants with similar light and moisture requirements. Keep
            taller species at the back and cascading ones at the edges for depth
            and visual balance. Using risers or stacked crates adds vertical
            variety, simulating a natural canopy effect.
          </p>
        </div>

        {/* COMMON MYTHS */}
        <div>
          <h3 className="text-2xl font-semibold mb-2">
            ❌ Common Indoor Plant Myths
          </h3>
          <p>
            Many beginner gardeners are held back by misinformation. Here are
            common myths and the truth behind them:
          </p>
          <ul className="list-disc pl-6 mt-2 space-y-1">
            <li>
              <strong>“Plants don’t need fertilizer indoors.”</strong> False.
              Potted soil loses nutrients quickly,  feed lightly during growing
              seasons for sustained health.
            </li>
            <li>
              <strong>“More water = more growth.”</strong> Overwatering
              suffocates roots. Plants need oxygen as much as moisture.
            </li>
            <li>
              <strong>“Artificial light can’t replace sunlight.”</strong> Modern
              LED grow lights can fully support photosynthesis if spectrum and
              timing match plant needs.
            </li>
            <li>
              <strong>“Misting alone increases humidity.”</strong> It only helps
              briefly. Grouping or pebble trays are more effective long-term.
            </li>
          </ul>
        </div>

        {/* STYLING TRENDS */}
        <div>
          <h3 className="text-2xl font-semibold mb-2">
            🪞 Current Styling Trends for Indoor Gardens
          </h3>
          <p>
            Home design is embracing biophilic living,  the blending of natural
            elements into modern interiors. Some of the most popular trends
            include:
          </p>
          <ul className="list-disc pl-6 mt-2 space-y-1">
            <li>
              <strong>Minimalist greenery:</strong> Using one large statement
              plant, such as a fiddle leaf fig, to anchor a clean, modern space.
            </li>
            <li>
              <strong>Terracotta revival:</strong> Natural clay pots regulate
              moisture and provide timeless, earthy appeal.
            </li>
            <li>
              <strong>Trailing shelves:</strong> Pothos and philodendrons
              cascading down floating shelves or window ledges.
            </li>
            <li>
              <strong>Mixing textures:</strong> Pairing glossy leaves with soft
              moss, cacti spines, or delicate ferns for contrast.
            </li>
          </ul>
        </div>

        {/* DIY PROJECTS */}
        <div>
          <h3 className="text-2xl font-semibold mb-2">
            🧺 Easy DIY Projects for Plant Lovers
          </h3>
          <p>
            Indoor gardening can be as creative as it is calming. Try these
            beginner-friendly DIY ideas that also make thoughtful gifts:
          </p>
          <ul className="list-disc pl-6 mt-2 space-y-1">
            <li>
              <strong>Self-watering planters:</strong> Create them with simple
              cotton wicks and recycled bottles.
            </li>
            <li>
              <strong>Mini propagation stations:</strong> Root cuttings from
              pothos or tradescantia in glass jars.
            </li>
            <li>
              <strong>Decorative moss frames:</strong> Preserve real moss to
              hang as living wall art.
            </li>
            <li>
              <strong>Plant labeling stones:</strong> Paint or engrave plant
              names onto small river rocks for identification.
            </li>
          </ul>
        </div>

        {/* PLANT CARE TECHNOLOGY */}
        <div>
          <h3 className="text-2xl font-semibold mb-2">
            📱 Smart Tools for Modern Plant Care
          </h3>
          <p>
            Technology can make houseplant maintenance easier than ever. Smart
            sensors now monitor soil moisture, humidity, and temperature,
            sending reminders straight to your phone. Bluetooth hygrometers
            track indoor climate, while automatic watering systems ensure
            consistency during vacations.
          </p>
          <p className="mt-2">
            Upcoming tools at <strong>AllIndoorPlants</strong> will include:
          </p>
          <ul className="list-disc pl-6 mt-2 space-y-1">
            <li>
              A <strong>Light & Water Calculator</strong> that suggests plant
              placement based on window direction and humidity.
            </li>
            <li>
              An <strong>AI-powered Plant Identifier</strong> for quick
              diagnosis of species and leaf problems.
            </li>
            <li>
              A <strong>Fertilizer Tracker</strong> that schedules feeding and
              notifies you when nutrients run low.
            </li>
          </ul>
        </div>

        {/* PLANT SELECTION */}
        <div>
          <h3 className="text-2xl font-semibold mb-2">
            🌼 Choosing the Right Plant for Your Lifestyle
          </h3>
          <p>
            Not every plant fits every person. If you travel often, choose
            low-maintenance species such as snake plants or ZZ plants. For pet
            owners, look for non-toxic options like spider plants or Boston
            ferns. Those who love bright colors might enjoy bromeliads, while
            minimalist spaces benefit from sculptural succulents.
          </p>
          <p className="mt-2">
            Consider your lighting, available time, and design preferences
            before buying. Healthy plant-people matches last years, not weeks.
          </p>
        </div>

        {/* HEALTH BENEFITS */}
        <div>
          <h3 className="text-2xl font-semibold mb-2">
            🌿 Health & Wellness Benefits of Indoor Plants
          </h3>
          <p>
            Studies show indoor plants can reduce stress, enhance focus, and
            improve air quality by filtering volatile organic compounds. They
            also help regulate humidity and provide sensory calm. Caring for
            plants encourages mindfulness,  a simple daily ritual that promotes
            well-being and connection to nature.
          </p>
        </div>

        {/* INDOOR GARDENING FOR SMALL SPACES */}
        <div>
          <h3 className="text-2xl font-semibold mb-2">
            🪟 Indoor Gardening for Small Apartments
          </h3>
          <p>
            Limited space doesn’t mean limited greenery. Vertical plant walls,
            hanging baskets, and narrow window shelves make small apartments
            feel open and lush. Choose slow-growing plants and compact
            containers. Mirrored walls can amplify light and give the illusion
            of a larger garden.
          </p>
        </div>

        {/* ENDING NOTE */}
        <div>
          <h3 className="text-2xl font-semibold mb-2">
            🌺 The Future of Home Greenery
          </h3>
          <p>
            The future of indoor gardening blends nature with design and
            technology. Expect to see more self-watering systems, eco-LED
            lighting that mimics sunrise cycles, and modular planters that
            double as furniture. <strong>AllIndoorPlants.com</strong> aims to
            guide this evolution with practical tips, expert insights, and
            modern tools to keep your home thriving, naturally.
          </p>
        </div>
      </section>

      {/* FAQ (SEO RICH) */}
      <section
        id="faq"
        className="bg-[#f4f8f4] border-t border-[#d7e1d8] py-20 px-6"
      >
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold font-[Poppins] mb-8 text-[#2f4632] text-center">
            🌿 Frequently Asked Questions
          </h2>
          <div className="space-y-6 text-[#4a6a58] text-sm leading-relaxed">
            <details className="bg-white border border-[#dbe4dc] rounded-lg p-4">
              <summary className="font-semibold cursor-pointer">
                What are the best low-light indoor plants?
              </summary>
              <p className="mt-2">
                Snake plants, ZZ plants, pothos, and peace lilies grow well in
                dimly lit rooms. These species adapt to indirect or artificial
                light, making them perfect for apartments or offices.
              </p>
            </details>
            <details className="bg-white border border-[#dbe4dc] rounded-lg p-4">
              <summary className="font-semibold cursor-pointer">
                How often should I water my plants?
              </summary>
              <p className="mt-2">
                Watering frequency depends on plant type, pot size, and
                humidity. Most indoor plants prefer slightly moist soil, not
                soggy. Always check the top inch of soil before watering again.
              </p>
            </details>
            <details className="bg-white border border-[#dbe4dc] rounded-lg p-4">
              <summary className="font-semibold cursor-pointer">
                What’s the best soil for indoor plants?
              </summary>
              <p className="mt-2">
                Use a light, well-draining potting mix. You can mix perlite,
                peat moss, and compost to ensure healthy root aeration and
                moisture balance.
              </p>
            </details>
            <details className="bg-white border border-[#dbe4dc] rounded-lg p-4">
              <summary className="font-semibold cursor-pointer">
                How do I increase humidity for my tropical plants?
              </summary>
              <p className="mt-2">
                Group plants together, use a pebble tray with water, or mist
                leaves occasionally. A small humidifier can also help maintain
                steady moisture levels for ferns and calatheas.
              </p>
            </details>
            <details className="bg-white border border-[#dbe4dc] rounded-lg p-4">
              <summary className="font-semibold cursor-pointer">
                Can indoor plants grow without sunlight?
              </summary>
              <p className="mt-2">
                While no plant can survive indefinitely without light, many
                species thrive under LED grow lights that mimic sunlight’s
                spectrum.
              </p>
            </details>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="text-center py-10 text-sm text-[#4a6a58] bg-[#f8faf7] border-t border-[#dbe4dc]">
        © {new Date().getFullYear()} AllIndoorPlants.com, Bringing nature home,
        one leaf at a time.
      </footer>
    </main>
  );
}
